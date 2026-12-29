"use client";
import PhoneInput, { getCountries, getCountryCallingCode } from "react-phone-number-input";
import flags from "react-phone-number-input/flags";
import es from "react-phone-number-input/locale/es";
import "react-phone-number-input/style.css";

const PAISES = {
  ...es,
  ...Object.fromEntries(getCountries().map((c) => [c, `${es[c]} (+${getCountryCallingCode(c)})`])),
};

type Props = { value: string; onChange: (v: string) => void; invalido: boolean };

/** WhatsApp con bandera y código de país, como en La Norita. Devuelve el número como +549... */
export default function CampoTelefono({ value, onChange, invalido }: Props) {
  return (
    <PhoneInput
      international
      countryCallingCodeEditable={false}
      defaultCountry="AR"
      flags={flags}
      labels={PAISES}
      value={value || undefined}
      onChange={(v) => onChange(v || "")}
      countrySelectProps={{ "aria-label": "País del WhatsApp" }}
      numberInputProps={{ id: "telefono", name: "tel", autoComplete: "tel", required: true, "aria-invalid": invalido, "aria-describedby": "ayuda-telefono error-telefono" }}
    />
  );
}
