import { BaseLayout, Button } from "@/app/components";
import { useRoutes } from "@/app/hooks";
import { useTranslation } from "react-i18next";

export const References: React.FC = () => {
  const { goToAboutTheAuthor } = useRoutes();
  const { t } = useTranslation("common");

  const referenceIds = ["1", "2", "3", "4", "5"];

  return (
    <BaseLayout.Root>
      <BaseLayout.Content className="!justify-start !h-[80%] !pt-[2rem] !pb-[1rem]">
        
        <h2 className="text-xl font-bold text-gray-700 mb-6 text-center">
          {t("Pages.References.Title") || "REFERÊNCIAS"}
        </h2>

        <ul className="h-full w-full text-black text-[0.85rem] flex flex-col gap-4 lg:px-4 px-5 list-decimal overflow-y-auto">
          {referenceIds.map((id) => {
            const fullText = t(`Pages.References.List.${id}`);
            
            const parts = fullText.split(/(https?:\/\/[^\s]+)/g);

            return (
              <li key={id} className="pl-2">
                <p className="text-gray-800 text-justify">
                  {parts.map((part, i) => 
                    part.match(/https?:\/\//) ? (
                      <a
                        key={i}
                        href={part}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 hover:underline break-all"
                      >
                        {part}
                      </a>
                    ) : (
                      <span key={i}>{part}</span>
                    )
                  )}
                </p>
              </li>
            );
          })}
        </ul>
      </BaseLayout.Content>

      <BaseLayout.Buttons>
        <Button onClick={goToAboutTheAuthor} label={t("Navigation.GoBack")} />
      </BaseLayout.Buttons>
    </BaseLayout.Root>
  );
};