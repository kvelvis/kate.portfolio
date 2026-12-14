import { useEffect, useRef, useState } from "react";
import { useLang } from "../../app/I18n";
import { sendHire } from "../../app/notify";
import { profile } from "../../data/profile";

const OPEN = "hire:open";

/** Opens the "채용 문의" form from anywhere (the header and Contact buttons). */
export const openHire = () => dispatchEvent(new Event(OPEN));

/** The "채용 문의" button. `className` picks the look: hire__open (blue) or hdr__hire (header). */
export function HireButton({ className = "hire__open" }) {
  const { t } = useLang();
  return (
    <button type="button" className={className} onClick={openHire} aria-haspopup="dialog">
      {t({ ko: "채용 문의", en: "Hiring inquiry", ru: "Предложить работу" })}
    </button>
  );
}

/**
  The "채용 문의" form in a dialog, mounted once in App: company, how to reach them, a message.
  Sent to Telegram through the notify worker (app/notify.js → sendHire).
*/
export default function HireDialog() {
  const { t } = useLang();
  const dlg = useRef(null);
  const [state, setState] = useState("idle"); // idle | sending | sent | error
  const email = profile.contacts.find((c) => c.label === "Email");

  useEffect(() => {
    const open = () => {
      setState((s) => (s === "sending" ? s : "idle"));
      if (!dlg.current?.open) dlg.current?.showModal();
    };
    addEventListener(OPEN, open);
    return () => removeEventListener(OPEN, open);
  }, []);
  const close = () => dlg.current?.close();

  const submit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k) => String(f.get(k) || "").trim();
    setState("sending");
    const ok = await sendHire({ company: get("company"), contact: get("contact"), message: get("message"), hp: get("website") });
    setState(ok ? "sent" : "error");
    if (ok) e.target.reset();
  };

  return (
    <dialog ref={dlg} className="hire" aria-labelledby="hire-title" onClick={(e) => e.target === e.currentTarget && close()}>
        <div className="hire__in">
          <button type="button" className="hire__x" onClick={close} aria-label={t({ ko: "닫기", en: "Close", ru: "Закрыть" })}>
            ×
          </button>
          <h3 id="hire-title">{t({ ko: "채용 문의", en: "Hiring inquiry", ru: "Предложить работу" })}</h3>

          {state === "sent" ? (
            <div className="hire__done" role="status">
              <p>
                {t({
                  ko: "메시지가 전달되었습니다. 확인 후 남겨주신 연락처로 답장드릴게요. 감사합니다!",
                  en: "Your message has been sent. I’ll reply to the contact you left. Thank you!",
                  ru: "Сообщение отправлено. Я отвечу по указанному контакту. Спасибо!",
                })}
              </p>
              <button type="button" className="hire__send" onClick={close}>
                {t({ ko: "닫기", en: "Close", ru: "Закрыть" })}
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <p className="hire__lead">
                {t({
                  ko: "회사명과 연락처를 남겨주시면 확인 후 바로 연락드리겠습니다.",
                  en: "Leave your company name and a way to reach you, and I’ll get back to you.",
                  ru: "Оставьте название компании и контакт — я свяжусь с вами.",
                })}
              </p>
              <label>
                <span>{t({ ko: "회사명", en: "Company", ru: "Компания" })} *</span>
                <input name="company" required maxLength={80} autoComplete="organization" />
              </label>
              <label>
                <span>{t({ ko: "연락처", en: "How to reach you", ru: "Как связаться" })} *</span>
                <input
                  name="contact"
                  required
                  maxLength={120}
                  autoComplete="email"
                  placeholder={t({ ko: "이메일, 전화번호 또는 카카오톡 ID", en: "Email, phone or KakaoTalk ID", ru: "Почта, телефон или KakaoTalk" })}
                />
              </label>
              <label>
                <span>{t({ ko: "메시지", en: "Message", ru: "Сообщение" })}</span>
                <textarea
                  name="message"
                  rows={5}
                  maxLength={1500}
                  placeholder={t({ ko: "포지션, 근무 형태 등 자유롭게 적어주세요.", en: "The role, type of work, anything you’d like to add.", ru: "Должность, формат работы — что угодно." })}
                />
              </label>
              {/* hidden from people; bots fill every field */}
              <input className="hire__hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              {state === "error" && (
                <p className="hire__err" role="alert">
                  {t({ ko: "전송하지 못했습니다. 잠시 후 다시 시도하시거나 ", en: "Couldn’t send it. Please try again in a moment or write to ", ru: "Не получилось отправить. Попробуйте ещё раз чуть позже или напишите на " })}
                  {email ? <a href={email.href}>{email.value}</a> : null}
                  {t({ ko: "로 연락 주세요.", en: ".", ru: "." })}
                </p>
              )}

              <p className="hire__privacy">
                {t({
                  ko: "입력하신 정보는 답장 목적으로만 사용되며 별도로 저장하지 않습니다.",
                  en: "Your details are used only to reply to you and are not stored.",
                  ru: "Данные используются только для ответа вам и нигде не хранятся.",
                })}
              </p>
              <button type="submit" className="hire__send" disabled={state === "sending"}>
                {state === "sending" ? t({ ko: "보내는 중…", en: "Sending…", ru: "Отправляю…" }) : t({ ko: "보내기", en: "Send", ru: "Отправить" })}
              </button>
            </form>
          )}
        </div>
    </dialog>
  );
}
