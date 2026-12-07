import {
  ActionIcon,
  Anchor,
  Button,
  Card,
  Divider,
  Group,
  Select,
  SimpleGrid,
  Stack,
  Switch,
  TagsInput,
  Text,
  Title,
} from "@mantine/core";
import { DateInput } from "@mantine/dates";
import { IconPlus, IconTrash } from "@tabler/icons-react";
import { Link, useParams, useRouter } from "@tanstack/react-router";
import dayjs from "dayjs";
import { useState } from "react";
import { Trans, useTranslation } from "react-i18next";

import { PersonName } from "../components/GhostMark";
import type { ApplicationDetail } from "../api/client";
import { useLinkContact, useUnlinkContact } from "../api/detailHooks";
import { useApplication, useContacts, useRoles, useUpdateApplication } from "../api/hooks";
import {
  ApplicationLoadError,
  ApplicationSummary,
  ApplicationSummarySkeleton,
  ApplicationTimeline,
  LogActivity,
} from "../components/ApplicationDrawer";
import { AtAGlance } from "../components/AtAGlance";
import { AttachmentsCard } from "../components/Attachments";
import { LinksCard } from "../components/Links";
import { BackLink, Page } from "../components/Page";
import { ButtonsSkeleton, ColumnsSkeleton } from "../components/PageSkeleton";
import { Loading } from "../components/QueryState";
import { RecordLayout } from "../components/RecordLayout";
import { TodosCard } from "../components/Todos";
import { NotesCard } from "../components/Notes";
import { relationLabel, relationOptions, type Relation } from "../api/peopleHooks";
import { ContactFormModal } from "../components/ContactFormModal";
import { DeleteButton } from "../components/DeleteButton";
import { OffersCard } from "../components/Offers";
import { SentDocumentsCard } from "../components/SentDocuments";
import { InterviewsCard } from "../components/Interviews";
import { useDraft } from "../utils/useDraft";

const toDate = (value: string | null) => (value ? dayjs(value).format("YYYY-MM-DD") : null);

function DetailsCard({ app }: { app: ApplicationDetail }) {
  const { t } = useTranslation("applications");
  const update = useUpdateApplication();
  // Fields follow the saved application (a move fills in the applied date) until edited here.
  const draft = useDraft(
    {
      applied_on: app.applied_on,
      follow_up_on: app.follow_up_on,
      snoozed_until: app.snoozed_until,
      tags: app.tags,
    },
    app.id,
  );
  const { values } = draft;

  return (
    <Card withBorder>
      <Stack gap="sm">
        <Title order={4}>{t("details.title")}</Title>
        {/* One per line on a phone, where three in a row leave no room for the date. */}
        <SimpleGrid cols={{ base: 1, xs: 3 }}>
          <DateInput
            label={t("details.appliedOn")}
            clearable
            value={values.applied_on}
            onChange={(v) => draft.set("applied_on", toDate(v))}
          />
          <DateInput
            label={t("details.followUpOn")}
            description={t("details.followUpHint")}
            clearable
            value={values.follow_up_on}
            onChange={(v) => draft.set("follow_up_on", toDate(v))}
          />
          <DateInput
            label={t("details.snoozeUntil")}
            description={t("details.snoozeHint")}
            clearable
            value={values.snoozed_until}
            onChange={(v) => draft.set("snoozed_until", toDate(v))}
          />
        </SimpleGrid>
        <TagsInput label={t("details.tags")} value={values.tags} onChange={(v) => draft.set("tags", v)} />
        <Group justify="space-between">
          <Switch
            label={t("details.archived")}
            checked={app.archived}
            onChange={(e) => update.mutate({ id: app.id, body: { archived: e.currentTarget.checked } })}
          />
          <Button
            disabled={!draft.dirty}
            loading={update.isPending}
            onClick={() => {
              // Only the fields edited here, so a value the server changed meanwhile isn't sent back.
              const sent = draft.changes;
              update.mutate(
                { id: app.id, body: sent },
                // Take whatever the server stored (e.g. normalised values) as the new baseline.
                { onSuccess: (saved) => draft.saved(sent, saved) },
              );
            }}
          >
            {t("details.save")}
          </Button>
        </Group>
      </Stack>
    </Card>
  );
}

/** A control in a wrapping row: they share the row equally, down to 11rem each, then take a line each. In the side
 * column (at most 420 px, 366 px inside the card) that's always a line each, since "Choose a contact" needs it; side
 * by side only when the page stacks. */
const SHARE = { flex: "1 1 11rem" };

function PeopleCard({ app }: { app: ApplicationDetail }) {
  const { t } = useTranslation("applications");
  const { data: contacts } = useContacts();
  const link = useLinkContact();
  const unlink = useUnlinkContact();
  const [contactId, setContactId] = useState<string | null>(null);
  const [relation, setRelation] = useState<string | null>("interviewer");
  const [creating, setCreating] = useState(false);
  const byId = new Map((contacts ?? []).map((c) => [c.id, c]));
  const linkAs = (id: string) =>
    link.mutate(
      { appId: app.id, contactId: id, relation: (relation ?? "other") as Relation },
      { onSuccess: () => setContactId(null) },
    );

  return (
    <Card withBorder>
      <Stack gap="sm">
        <Title order={4}>{t("people.title")}</Title>
        {app.contacts.length === 0 && (
          <Text size="sm" c="dimmed">
            {t("people.none")}
          </Text>
        )}
        {app.contacts.map((l) => {
          const person = byId.get(l.contact_id);
          const email = person?.details.find((d) => d.kind === "email")?.value;
          return (
            <Group key={l.id} justify="space-between" wrap="nowrap">
              <div>
                {person ? (
                  <Anchor component={Link} to={`/people/${person.id}`} size="sm" fw={600}>
                    <PersonName id={person.id} name={person.name} />
                  </Anchor>
                ) : (
                  <Text size="sm" fw={600}>
                    {t("people.unknown")}
                  </Text>
                )}
                <Text size="xs" c="dimmed">
                  {email
                    ? t("people.relationEmail", { relation: relationLabel(l.relation), email })
                    : relationLabel(l.relation)}
                </Text>
              </div>
              <ActionIcon
                variant="subtle"
                color="gray"
                aria-label={person ? t("people.remove", { name: person.name }) : t("people.removeUnknown")}
                onClick={() =>
                  window.confirm(
                    person
                      ? t("people.removeConfirm", { name: person.name })
                      : t("people.removeUnknownConfirm"),
                  ) && unlink.mutate({ appId: app.id, linkId: l.id })
                }
              >
                <IconTrash size={16} />
              </ActionIcon>
            </Group>
          );
        })}
        <Divider />
        {/* Side by side when the card has room; in a narrow side column, one per line rather than cut short. */}
        <Group wrap="wrap" align="flex-end">
          <Select
            style={SHARE}
            label={t("people.add")}
            placeholder={t("people.choose")}
            searchable
            data={(contacts ?? []).map((c) => ({ value: c.id, label: c.name }))}
            value={contactId}
            onChange={setContactId}
          />
          <Select
            style={SHARE}
            label={t("people.as")}
            data={relationOptions()}
            value={relation}
            onChange={setRelation}
            allowDeselect={false}
          />
        </Group>
        <Group wrap="wrap">
          <Button
            style={SHARE}
            variant="light"
            disabled={!contactId || !relation}
            loading={link.isPending}
            onClick={() => contactId && linkAs(contactId)}
          >
            {t("people.link")}
          </Button>
          <Button
            style={SHARE}
            variant="default"
            leftSection={<IconPlus size={14} />}
            onClick={() => setCreating(true)}
          >
            {t("people.newPerson")}
          </Button>
        </Group>
        <Text size="xs" c="dimmed">
          <Trans
            t={t}
            i18nKey="people.newHint"
            // The company is a component, not a value: <Trans> would read a "<" in it as markup.
            components={{ b: <b />, company: <>{app.company_name}</> }}
          />
        </Text>
      </Stack>
      <ContactFormModal
        opened={creating}
        onClose={() => setCreating(false)}
        defaultCompanyId={app.company_id}
        onSaved={(saved) => linkAs(saved.id)}
      />
    </Card>
  );
}

const WORK_MODES = {
  remote: "role.workModes.remote",
  hybrid: "role.workModes.hybrid",
  office: "role.workModes.office",
} as const;

function RoleCard({ app }: { app: ApplicationDetail }) {
  const { t } = useTranslation("applications");
  const { data: roles } = useRoles();
  const role = roles?.find((r) => r.id === app.role_id);
  return (
    <Card withBorder>
      <Stack gap={6}>
        <Title order={4}>{t("role.title")}</Title>
        <Anchor component={Link} to={`/roles/${app.role_id}`} size="sm" fw={600}>
          {app.role_title}
        </Anchor>
        <Anchor component={Link} to={`/companies/${app.company_id}`} size="sm">
          {app.company_name}
        </Anchor>
        {role?.location && <Text size="sm">{role.location}</Text>}
        {role?.work_mode &&
          (Object.hasOwn(WORK_MODES, role.work_mode) ? (
            <Text size="sm">{t(WORK_MODES[role.work_mode as keyof typeof WORK_MODES])}</Text>
          ) : (
            // A value the app doesn't know (older or hand-edited data) shows as saved, capitalised.
            <Text size="sm" tt="capitalize">
              {role.work_mode}
            </Text>
          ))}
        {role?.url && (
          <Anchor href={role.url} target="_blank" rel="noreferrer" size="sm">
            {t("role.jobAd")}
          </Anchor>
        )}
      </Stack>
    </Card>
  );
}

export function ApplicationPage() {
  const { t } = useTranslation("applications");
  const { appId } = useParams({ from: "/applications/$appId" });
  const { data: app, isError, error } = useApplication(appId);
  const router = useRouter();

  return (
    <Page>
      <Group justify="space-between">
        <BackLink to="/applications">{t("page.back")}</BackLink>
        {app ? (
          <DeleteButton
            kind="application"
            id={app.id}
            name={t("page.deleteName", { company: app.company_name, role: app.role_title })}
            confirm={t("page.deleteConfirm", { company: app.company_name, role: app.role_title })}
            onDeleted={() => router.history.push("/applications")}
          />
        ) : (
          // Delete's place, so the row doesn't grow when it comes; busy like the skeleton below it.
          !isError && (
            <Loading>
              <ButtonsSkeleton count={1} />
            </Loading>
          )
        )}
      </Group>
      {isError ? (
        <ApplicationLoadError error={error} />
      ) : !app ? (
        <Loading gap="md">
          {/* The summary (role, company, badges, buttons, route lines), then the first cards. */}
          <ColumnsSkeleton
            top={<ApplicationSummarySkeleton />}
            main={[250, 287]}
            second={[209, 176]}
            side={[219, 163, 450]}
          />
        </Loading>
      ) : (
        <RecordLayout
          summary={<ApplicationSummary app={app} />}
          // Where it stands and what happens next, then what's kept with it and what's happened.
          main={[
            <>
              <AtAGlance app={app} />
              {/* keyed by id, not updated_at: other changes (archive, moves) keep unsaved edits */}
              <DetailsCard key={app.id} app={app} />
              <InterviewsCard applicationId={app.id} />
              <OffersCard applicationId={app.id} roleId={app.role_id} />
            </>,
            <>
              <NotesCard entity={`application:${app.id}`} />
              <LinksCard entityType="application" entityId={app.id} />
              <AttachmentsCard
                entityType="application"
                entityId={app.id}
                inherited={{ entityType: "role", entityId: app.role_id, label: t("page.fromRole") }}
              />
              <SentDocumentsCard app={app} />
              <Card withBorder>
                <Stack gap="sm">
                  <Title order={4}>{t("log.title")}</Title>
                  <LogActivity key={app.id} id={app.id} />
                </Stack>
              </Card>
              <Card withBorder>
                <Stack gap="sm">
                  <Title order={4}>{t("timeline.title")}</Title>
                  <ApplicationTimeline app={app} />
                </Stack>
              </Card>
            </>,
          ]}
          side={
            <>
              <TodosCard entityType="application" entityId={app.id} />
              <RoleCard app={app} />
              <PeopleCard app={app} />
            </>
          }
        />
      )}
    </Page>
  );
}
