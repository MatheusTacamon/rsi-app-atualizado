import { useEffect } from "react";
import { LogoOnClipboard } from "@/app/components/PageLayout/LogoOnClipboard";
import { BaseLayout } from "@/app/components";
import { useRoutes } from "@/app/hooks";
import { useTranslation } from "react-i18next";

export const Cover: React.FC = () => {
  const { goToLogin } = useRoutes();
  const { t, i18n } = useTranslation("common");

  useEffect(() => {
    const timer = setTimeout(() => {
      goToLogin();
    }, 1200);

    return () => clearTimeout(timer);
  }, [goToLogin]);

  const toggleLanguage = () => {
    const newLang = i18n.language.includes('en') ? 'pt' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <BaseLayout.Root>
      <BaseLayout.Content
        className="flex flex-col items-center justify-center h-full min-h-[80vh] !p-0"
      >
        <div className="mb-4">
           <LogoOnClipboard size={400} show />
        </div>

        <p className="text-xl font-bold text-center text-gray-700 mb-6">
          {t("Pages.Cover.Title")}
        </p>

        <div 
          className="flex flex-col items-center gap-1 cursor-pointer hover:opacity-75 transition-opacity z-50" 
          onClick={toggleLanguage}
        >
            <span className="text-4xl" role="img" aria-label="Bandeira do Brasil">🇧🇷</span>
            <p className="text-xs text-gray-500 font-medium text-center max-w-[200px]">
                {t("Pages.Cover.LanguageHint")}
            </p>
        </div>

      </BaseLayout.Content>
    </BaseLayout.Root>
  );
};