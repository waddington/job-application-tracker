import { ActionIcon, Box, Button, Menu, Modal, Tooltip } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconCheck,
  IconChevronDown,
  IconExternalLink,
  IconHelp,
  IconPlus,
  IconWorld,
} from "@tabler/icons-react";
import { useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";

import {
  ADD_LANGUAGE_GUIDE,
  chosenFormats,
  DRAFT_LANGUAGES,
  formatChoices,
  isDraft,
  isLanguage,
  LANGUAGE_NAMES,
  LANGUAGES,
  PSEUDO,
  saveFormats,
  saveLanguage,
} from "../i18n/language";
import { HowItWorks } from "./HowItWorks";
import classes from "./Layout.module.css";
import { NewApplicationModal } from "./NewApplicationModal";

// The header's buttons, kept apart from How it works' text (which moves with Today) so the
// hard-coded-text lint rule covers them.

export function HelpButton() {
  const { t } = useTranslation();
  const [opened, { open, close }] = useDisclosure();
  return (
    <>
      <Tooltip label={t("header.help")}>
        <ActionIcon variant="subtle" size="lg" aria-label={t("header.help")} onClick={open}>
          <IconHelp size={18} />
        </ActionIcon>
      </Tooltip>
      <Modal opened={opened} onClose={close} title={t("header.help")} size="lg">
        <HowItWorks />
      </Modal>
    </>
  );
}

/** "New application" from any page; opens the new application's page once it's added. */
export function NewApplicationButton({
  size = "sm",
  compact,
}: {
  size?: "xs" | "sm" | "md";
  compact?: boolean;
}) {
  const { t } = useTranslation();
  const [opened, { open, close }] = useDisclosure();
  const router = useRouter();
  return (
    <>
      {compact ? (
        <>
          <Box visibleFrom="md">
            <Button size={size} leftSection={<IconPlus size={16} />} onClick={open}>
              {t("header.newApplication")}
            </Button>
          </Box>
          <Tooltip label={t("header.newApplication")}>
            <ActionIcon hiddenFrom="md" size="lg" aria-label={t("header.newApplication")} onClick={open}>
              <IconPlus size={18} />
            </ActionIcon>
          </Tooltip>
        </>
      ) : (
        <Button size={size} leftSection={<IconPlus size={16} />} onClick={open}>
          {t("header.newApplication")}
        </Button>
      )}
      <NewApplicationModal
        opened={opened}
        onClose={(id) => {
          close();
          if (id) router.history.push(`/applications/${id}`);
        }}
      />
    </>
  );
}

/**
 * Change the language by hand (docs/rfc/i18n.md §6): the shipped languages by their own names,
 * then a greyed-out "More coming soon". A language with regional formats (FORMAT_CHOICES) has an
 * entry per region, e.g. "Español (Latinoamérica)" and "Español (España)": the same language, with
 * its formats kept in this browser too. The choice is kept in this browser. In dev, the
 * pseudo-language and any draft languages are offered too, and never kept. Last, a plain link to
 * the guide for adding a language: the app fetches nothing, and the browser only goes there if
 * you open it.
 */
export function LanguageSwitch() {
  const { t, i18n } = useTranslation();
  const [opened, setOpened] = useState(false);
  // The language asked for, not i18next's resolvedLanguage: a draft with no text files yet
  // resolves to English.
  const shown = i18n.language;
  const ownName = (lang: string) => {
    const chosen = chosenFormats(lang);
    const choice = formatChoices(lang).find((c) => c.locale === chosen);
    return choice?.name ?? (isLanguage(lang) ? LANGUAGE_NAMES[lang] : (DRAFT_LANGUAGES[lang] ?? lang));
  };
  const draftName = (lang: string) => t("language.draft", { name: ownName(lang) });
  const name = isLanguage(shown) ? ownName(shown) : isDraft(shown) ? draftName(shown) : t("language.pseudo");
  /** Change the language, and with `formats` its regional formats (Spanish's es-419 or es-ES). */
  const choose = (lang: string, formats?: string) => {
    if (formats) saveFormats(formats);
    // Even to the language already shown: a new format choice re-renders what uses it.
    void i18n.changeLanguage(lang);
    if (isLanguage(lang)) saveLanguage(lang);
  };
  const current = (lang: string, formats?: string) =>
    shown === lang && (!formats || chosenFormats(lang) === formats)
      ? { rightSection: <IconCheck size={14} aria-hidden />, "aria-current": "true" as const }
      : {};
  /** A language's entries: one per format choice, else one. */
  const entries = (lang: string, label: (name: string) => string) => {
    const choices = formatChoices(lang);
    if (!choices.length) {
      return [
        <Menu.Item key={lang} lang={lang} onClick={() => choose(lang)} {...current(lang)}>
          {label(isLanguage(lang) ? LANGUAGE_NAMES[lang] : (DRAFT_LANGUAGES[lang] ?? lang))}
        </Menu.Item>,
      ];
    }
    return choices.map((choice) => (
      <Menu.Item
        key={choice.locale}
        lang={choice.locale}
        onClick={() => choose(lang, choice.locale)}
        {...current(lang, choice.locale)}
      >
        {label(choice.name)}
      </Menu.Item>
    ));
  };
  return (
    <Menu position="bottom-end" withinPortal onChange={setOpened}>
      {/* Tooltip outside Menu.Target, so the button itself gets the menu's aria-haspopup and
          aria-expanded; hidden while the menu is open. */}
      <Tooltip label={t("language.label")} disabled={opened}>
        <Menu.Target>
          <Button
            variant="default"
            size="compact-sm"
            classNames={{ root: classes.language, section: classes.languageSection }}
            aria-label={t("language.current", { name })}
            leftSection={<IconWorld size={16} aria-hidden />}
            rightSection={
              <Box component="span" visibleFrom="md" lh={0}>
                <IconChevronDown size={14} aria-hidden />
              </Box>
            }
          >
            {/* No name or arrow below md (992 px), so the header stays one row (Layout.module.css). */}
            <Box component="span" visibleFrom="md">
              {name}
            </Box>
          </Button>
        </Menu.Target>
      </Tooltip>
      <Menu.Dropdown>
        <Menu.Label>{t("language.label")}</Menu.Label>
        {LANGUAGES.flatMap((lang) => entries(lang, (own) => own))}
        <Menu.Item disabled>{t("language.comingSoon")}</Menu.Item>
        {import.meta.env.DEV && (
          <Menu.Item onClick={() => choose(PSEUDO)} {...current(PSEUDO)}>
            {t("language.pseudo")}
          </Menu.Item>
        )}
        {import.meta.env.DEV &&
          Object.keys(DRAFT_LANGUAGES).flatMap((lang) =>
            entries(lang, (own) => t("language.draft", { name: own })),
          )}
        <Menu.Divider />
        <Menu.Item
          component="a"
          href={ADD_LANGUAGE_GUIDE}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("language.addYoursLabel")}
          rightSection={<IconExternalLink size={14} aria-hidden />}
        >
          {t("language.addYours")}
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
