import { InputWithLabel, BaseLayout, Button } from "@/app/components";
import { useRoutes } from "@/app/hooks";

import { useLogin } from "./hooks";
import { useTranslation } from "react-i18next";

export const Login: React.FC = () => {
  const { goToForgotPassword, goToRegistration } = useRoutes();

  const { email, doLogin, password, setEmail, setPassword } = useLogin();

  const { t, i18n } = useTranslation("common");

  const passwordOnKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") doLogin();
  };

  const toggleLanguage = () => {
    const newLang = i18n.language.includes('en') ? 'pt' : 'en';
    i18n.changeLanguage(newLang);
  };

  const isPortuguese = i18n.language.includes('pt');

  const targetFlag = isPortuguese ? "🇺🇸" : "🇧🇷";

  return (
    <BaseLayout.Root>
      <BaseLayout.Content className="!pt-[6rem]">
        
        <div 
          className="flex flex-col items-center gap-1 cursor-pointer hover:opacity-75 transition-opacity mb-8" 
          onClick={toggleLanguage}
        >
            <span className="text-4xl" role="img" aria-label="Mudar idioma">
                {targetFlag}
            </span>
            
            <p className="text-xs text-gray-500 font-medium text-center max-w-[200px]">
                {t("Pages.Cover.LanguageHint")}
            </p>
        </div>

        <InputWithLabel
          placeholder={t("Pages.Login.Input.Email.Placeholder")}
          onChange={setEmail}
          label={t("Pages.Login.Input.Email.Label")}
          value={email}
        />

        <InputWithLabel
          onKeyDown={passwordOnKeyDown}
          placeholder={t("Pages.Login.Input.Password.Placeholder")}
          onChange={setPassword}
          value={password}
          label={t("Pages.Login.Input.Password.Label")}
          password
        />
      </BaseLayout.Content>

      <BaseLayout.Buttons>
        <Button
          onClick={goToForgotPassword}
          label={t("Pages.Login.Buttons.RecoverPassword")}
        />

        <Button
          onClick={goToRegistration}
          label={t("Pages.Login.Buttons.Register")}
        />

        <Button onClick={doLogin} label={t("Pages.Login.Buttons.Login")} />
      </BaseLayout.Buttons>
    </BaseLayout.Root>
  );
};