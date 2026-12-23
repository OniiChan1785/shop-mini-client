import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import AdminNav from "../../components/layout/AdminNav";
import {
  createBackup,
  deleteBackup,
  downloadBackup,
  getBackups,
  saveBackupConfig,
} from "../../services/adminService";
import type { BackupConfig, BackupFile } from "../../services/adminService";
import { getErrorMessage } from "../../services/api";

function formatSize(bytes: number) {
  return bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} KB`;
}

const formatTime = (iso: string) => new Date(iso).toLocaleString("vi-VN");

// Chỉ Siêu Admin: sao lưu CSDL ra tệp .sql và cấu hình sao lưu tự động
export default function AdminBackupPage() {
  const [files, setFiles] = useState<BackupFile[] | null>(null);
  const [config, setConfig] = useState<BackupConfig | null>(null);
  const [form, setForm] = useState({ autoEnabled: false, intervalHours: "24", keep: "7" });
  const [working, setWorking] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(() => {
    getBackups()
      .then((data) => {
        setFiles(data.files);
        setConfig(data.config);
        setForm({
          autoEnabled: data.config.autoEnabled,
          intervalHours: String(data.config.intervalHours),
          keep: String(data.config.keep),
        });
      })
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Gọi một thao tác, hiện thông báo thành công hoặc lỗi
  const run = async (action: () => Promise<string>) => {
    setError("");
    setMessage("");
    setWorking(true);
    try {
      setMessage(await action());
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setWorking(false);
    }
  };

  const handleBackupNow = () => run(async () => `Đã tạo bản sao lưu ${await createBackup()}`);

  const handleSaveConfig = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      await saveBackupConfig({
        autoEnabled: form.autoEnabled,
        intervalHours: Number(form.intervalHours),
        keep: Number(form.keep),
      });
      return "Đã lưu cấu hình sao lưu";
    });
  };

  const handleDelete = (f: BackupFile) => {
    if (!confirm(`Xóa bản sao lưu ${f.name}? Tệp sẽ bị xóa khỏi máy chủ.`)) return;
    run(async () => {
      await deleteBackup(f.name);
      return `Đã xóa ${f.name}`;
    });
  };

  const handleDownload = (f: BackupFile) => {
    downloadBackup(f.name).catch((err) => setError(getErrorMessage(err)));
  };

  const list = files ?? [];
  const latest = list[0];
  const nextAuto =
    config?.autoEnabled && config.lastAutoAt
      ? new Date(new Date(config.lastAutoAt).getTime() + config.intervalHours * 3600 * 1000)
      : null;

  return (
    <div className="container page-block admin-page">
      <AdminNav />

      <div className="admin-stats">
        <div className="stat-card">
          <span className="stat-icon blue">💾</span>
          <div>
            <strong>{list.length}</strong>
            <span>Bản sao lưu</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon green">🕒</span>
          <div>
            <strong>{latest ? new Date(latest.createdAt).toLocaleDateString("vi-VN") : "Chưa có"}</strong>
            <span>Lần sao lưu gần nhất</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon purple">⚙️</span>
          <div>
            <strong>{config?.autoEnabled ? `${config.intervalHours} giờ/lần` : "Đang tắt"}</strong>
            <span>Sao lưu tự động</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon orange">📦</span>
          <div>
            <strong>{formatSize(list.reduce((sum, f) => sum + f.size, 0))}</strong>
            <span>Dung lượng</span>
          </div>
        </div>
      </div>

      <div className="admin-two-col">
        <form className="admin-card admin-editor" onSubmit={handleSaveConfig}>
          <div className="admin-card-head">
            <div>
              <h3>Cấu hình sao lưu</h3>
              <p>Máy chủ tự sao lưu theo chu kỳ và chỉ giữ lại các bản mới nhất.</p>
            </div>
          </div>
          <label className="switch-row">
            <input
              type="checkbox"
              checked={form.autoEnabled}
              onChange={(e) => setForm({ ...form, autoEnabled: e.target.checked })}
            />
            <span>Bật sao lưu tự động</span>
          </label>
          <div className="admin-grid backup-grid">
            <label>
              Chu kỳ (giờ)
              <input
                type="number"
                min={1}
                max={168}
                value={form.intervalHours}
                onChange={(e) => setForm({ ...form, intervalHours: e.target.value })}
              />
            </label>
            <label>
              Số bản tự động giữ lại
              <input
                type="number"
                min={1}
                max={30}
                value={form.keep}
                onChange={(e) => setForm({ ...form, keep: e.target.value })}
              />
            </label>
          </div>
          <p className="backup-note">
            {config?.lastAutoAt ? `Lần tự động gần nhất: ${formatTime(config.lastAutoAt)}. ` : ""}
            {nextAuto ? `Lần kế tiếp khoảng: ${nextAuto.toLocaleString("vi-VN")}.` : ""}
          </p>
          <div className="form-actions">
            <button className="btn" type="submit" disabled={working}>
              💾 Lưu cấu hình
            </button>
          </div>
        </form>

        <section className="admin-card">
          <div className="admin-card-head">
            <div>
              <h3>Sao lưu ngay</h3>
              <p>Xuất toàn bộ CSDL (sách, danh mục, tài khoản, đơn hàng) ra một tệp .sql.</p>
            </div>
          </div>
          <button type="button" className="btn btn-block" disabled={working} onClick={handleBackupNow}>
            {working ? "Đang xử lý..." : "⬇ Tạo bản sao lưu"}
          </button>
          <div className="backup-help">
            <strong>Khôi phục dữ liệu</strong>
            <p>
              Tải tệp .sql về, mở phpMyAdmin, chọn CSDL shopmini, vào thẻ Import và chọn tệp vừa tải. Dữ liệu sẽ
              quay về đúng thời điểm sao lưu.
            </p>
          </div>
        </section>
      </div>

      {message && <p className="admin-alert success">{message}</p>}
      {error && <p className="admin-alert error">{error}</p>}

      <section className="admin-card">
        <div className="admin-card-head">
          <div>
            <h3>Các bản sao lưu</h3>
            <p>{files ? `${list.length} tệp, mới nhất ở trên` : "Đang tải..."}</p>
          </div>
        </div>
        {files && list.length === 0 ? (
          <div className="admin-empty">
            <span>🗄️</span>
            <p>Chưa có bản sao lưu nào. Bấm “Tạo bản sao lưu” để tạo bản đầu tiên.</p>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="admin-table pretty">
              <thead>
                <tr>
                  <th>Tên tệp</th>
                  <th>Loại</th>
                  <th>Thời gian</th>
                  <th>Dung lượng</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {list.map((f) => (
                  <tr key={f.name}>
                    <td>
                      <code className="backup-name">{f.name}</code>
                    </td>
                    <td>
                      <span className={f.auto ? "role-badge role-admin" : "role-badge role-superadmin"}>
                        {f.auto ? "Tự động" : "Tạo tay"}
                      </span>
                    </td>
                    <td>
                      <span className="cell-date">{formatTime(f.createdAt)}</span>
                    </td>
                    <td>{formatSize(f.size)}</td>
                    <td className="row-actions">
                      <button type="button" className="icon-action edit" onClick={() => handleDownload(f)}>
                        ⬇ Tải về
                      </button>
                      <button
                        type="button"
                        className="icon-action del"
                        disabled={working}
                        onClick={() => handleDelete(f)}
                      >
                        🗑️ Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
