import { useEffect } from "react";
import { X } from "lucide-react";
import { contact } from "../../data/contact";

export function WeChatModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    document.body.classList.add("modal-open");
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", close);
    return () => {
      document.body.classList.remove("modal-open");
      document.removeEventListener("keydown", close);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div className="wechat-modal" role="dialog" aria-modal="true" aria-label="Add WeChat" onMouseDown={(event) => event.stopPropagation()}>
        <button type="button" aria-label="Close modal" onClick={onClose}>
          <X size={22} />
        </button>
        <div className="wechat-modal__qr" aria-label={`微信二维码 ${contact.qrValue}`}>
          <img src={contact.qrImage} alt={`添加微信 ${contact.qrValue}`} />
        </div>
        <p>添加微信</p>
        <strong>{contact.wechat}</strong>
        <span>预约体验课 / 咨询课程 / 品牌合作</span>
        <small>请备注：课程 / 活动 / 合作</small>
      </div>
    </div>
  );
}
