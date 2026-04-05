import { useState } from "react";
import emailjs from "@emailjs/browser";
import { saveLead } from "../utils/leads";
import config from "../config";
import { useLang } from "../context/LangContext";
import { translations } from "../translations";

const EMAILJS_SERVICE_ID = "service_8s0qtbn";
const EMAILJS_TEMPLATE_ID = "template_c5flo2g";
const EMAILJS_PUBLIC_KEY = "I47v3Wh7uhEGKTihT";

export default function ContactSection() {
  const { lang } = useLang();
  const T = translations[lang].contact;

  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [dialCode, setDialCode] = useState("+212");
  const [form, setForm] = useState({ name: "", email: "", phone: "", msg: "" });
  const [fieldErrors, setFieldErrors] = useState({});

  const validate = () => {
    const V = T.validation;
    const errors = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    const msg = form.msg.trim();

    if (!name) errors.name = V.nameRequired;
    else if (name.length < 2) errors.name = V.nameMin;
    else if (!/^[\p{L}\s'-]+$/u.test(name)) errors.name = V.nameInvalid;

    if (!email) errors.email = V.emailRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = V.emailInvalid;

    if (!phone) errors.phone = V.phoneRequired;
    else if (!/^\d+$/.test(phone)) errors.phone = V.phoneInvalid;
    else if (phone.length < 6) errors.phone = V.phoneMin;

    if (!msg) errors.msg = V.msgRequired;
    else if (msg.length < 10) errors.msg = V.msgMin;

    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (fieldErrors[name]) setFieldErrors((fe) => ({ ...fe, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) { setFieldErrors(errors); return; }
    setLoading(true);
    setError(null);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          phone: `${dialCode} ${form.phone}`,
          message: form.msg,
        },
        EMAILJS_PUBLIC_KEY,
      );
      saveLead(form);
      setSent(true);
    } catch {
      setError(T.errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container contact-inner">
        <div className="contact-info">
          <h2 className="section-title">{T.title}</h2>
          <p className="section-sub">{T.sub}</p>
          <ul className="contact-list">
            <li>
              <span>📍</span>
              <span>{config.address}</span>
            </li>
            <li>
              <span>📞</span>
              <a href={`tel:${config.phone}`}>{config.phone}</a>
            </li>
            <li>
              <span>✉️</span>
              <a href={`mailto:${config.email}`}>{config.email}</a>
            </li>
            <li>
              <span>⏰</span>
              <span>{config.hours}</span>
            </li>
          </ul>
        </div>

        <div className="contact-form-wrap">
          {sent ? (
            <div className="form-success">
              <span>✅</span>
              <h3>{T.successTitle}</h3>
              <p>{T.successSub}</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="field-wrap">
                  <input
                    name="name"
                    placeholder={T.namePlaceholder}
                    value={form.name}
                    onChange={handleChange}
                    className={fieldErrors.name ? "input-error" : ""}
                  />
                  {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
                </div>
                <div className="field-wrap">
                  <input
                    name="email"
                    type="email"
                    placeholder={T.emailPlaceholder}
                    value={form.email}
                    onChange={handleChange}
                    className={fieldErrors.email ? "input-error" : ""}
                  />
                  {fieldErrors.email && <span className="field-error">{fieldErrors.email}</span>}
                </div>
              </div>
              <div className="field-wrap">
                <div className={`phone-input-group${fieldErrors.phone ? " input-error-border" : ""}`}>
                  <select
                    className="dial-select"
                    value={dialCode}
                    onChange={(e) => setDialCode(e.target.value)}
                  >
                    <option value="+212">🇲🇦 +212 Maroc</option>
                    <option value="+213">🇩🇿 +213 Algérie</option>
                    <option value="+216">🇹🇳 +216 Tunisie</option>
                    <option value="+20">🇪🇬 +20 Égypte</option>
                    <option value="+218">🇱🇾 +218 Libye</option>
                    <option value="+222">🇲🇷 +222 Mauritanie</option>
                    <option value="+223">🇲🇱 +223 Mali</option>
                    <option value="+224">🇬🇳 +224 Guinée</option>
                    <option value="+225">🇨🇮 +225 Côte d'Ivoire</option>
                    <option value="+226">🇧🇫 +226 Burkina Faso</option>
                    <option value="+227">🇳🇪 +227 Niger</option>
                    <option value="+228">🇹🇬 +228 Togo</option>
                    <option value="+229">🇧🇯 +229 Bénin</option>
                    <option value="+220">🇬🇲 +220 Gambie</option>
                    <option value="+221">🇸🇳 +221 Sénégal</option>
                    <option value="+230">🇲🇺 +230 Maurice</option>
                    <option value="+231">🇱🇷 +231 Libéria</option>
                    <option value="+232">🇸🇱 +232 Sierra Leone</option>
                    <option value="+233">🇬🇭 +233 Ghana</option>
                    <option value="+234">🇳🇬 +234 Nigeria</option>
                    <option value="+235">🇹🇩 +235 Tchad</option>
                    <option value="+236">🇨🇫 +236 Centrafrique</option>
                    <option value="+237">🇨🇲 +237 Cameroun</option>
                    <option value="+238">🇨🇻 +238 Cap-Vert</option>
                    <option value="+239">🇸🇹 +239 São Tomé</option>
                    <option value="+240">🇬🇶 +240 Guinée Éq.</option>
                    <option value="+241">🇬🇦 +241 Gabon</option>
                    <option value="+242">🇨🇬 +242 Congo</option>
                    <option value="+243">🇨🇩 +243 RD Congo</option>
                    <option value="+244">🇦🇴 +244 Angola</option>
                    <option value="+245">🇬🇼 +245 Guinée-Bissau</option>
                    <option value="+249">🇸🇩 +249 Soudan</option>
                    <option value="+250">🇷🇼 +250 Rwanda</option>
                    <option value="+251">🇪🇹 +251 Éthiopie</option>
                    <option value="+252">🇸🇴 +252 Somalie</option>
                    <option value="+253">🇩🇯 +253 Djibouti</option>
                    <option value="+254">🇰🇪 +254 Kenya</option>
                    <option value="+255">🇹🇿 +255 Tanzanie</option>
                    <option value="+256">🇺🇬 +256 Ouganda</option>
                    <option value="+257">🇧🇮 +257 Burundi</option>
                    <option value="+258">🇲🇿 +258 Mozambique</option>
                    <option value="+260">🇿🇲 +260 Zambie</option>
                    <option value="+261">🇲🇬 +261 Madagascar</option>
                    <option value="+263">🇿🇼 +263 Zimbabwe</option>
                    <option value="+264">🇳🇦 +264 Namibie</option>
                    <option value="+265">🇲🇼 +265 Malawi</option>
                    <option value="+266">🇱🇸 +266 Lesotho</option>
                    <option value="+267">🇧🇼 +267 Botswana</option>
                    <option value="+268">🇸🇿 +268 Eswatini</option>
                    <option value="+269">🇰🇲 +269 Comores</option>
                    <option value="+27">🇿🇦 +27 Afrique du Sud</option>
                    <option value="+211">🇸🇸 +211 Soudan du Sud</option>
                    <option value="+291">🇪🇷 +291 Érythrée</option>
                  </select>
                  <input
                    name="phone"
                    placeholder={T.phonePlaceholder}
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
                {fieldErrors.phone && <span className="field-error">{fieldErrors.phone}</span>}
              </div>
              <div className="field-wrap">
                <textarea
                  name="msg"
                  rows={5}
                  placeholder={T.msgPlaceholder}
                  value={form.msg}
                  onChange={handleChange}
                  className={fieldErrors.msg ? "input-error" : ""}
                />
                {fieldErrors.msg && <span className="field-error">{fieldErrors.msg}</span>}
              </div>
              {error && <p className="form-error">{error}</p>}
              <button
                type="submit"
                className="btn btn-primary btn-full"
                disabled={loading}
              >
                {loading ? T.sending : T.send}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
