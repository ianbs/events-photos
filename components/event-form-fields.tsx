"use client";

import { useState } from "react";
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/events/invitation-message-template";

import {
  DEFAULT_EVENT_CLOSING_MESSAGE,
  suggestEventSlug,
} from "@/lib/events/event-validation";

export type EventFormValues = {
  instructions: string | null;
  whatsappMessage: string | null;
  galleryMessage: string | null;
  saveTheDateLinkLabel: string | null;
  location: string | null;
  mapsUrl: string | null;
  showLocation: boolean;
  maxCompanions: number | null;
  availabilityUntil: string | null;
  closingMessage: string;
  eventDate: string;
  isActive: boolean;
  name: string;
  organizerContact: string | null;
  slug: string;
};

type EventFormFieldsProps = {
  defaultValues?: EventFormValues;
  pending: boolean;
  pendingLabel: string;
  showSlugChangeWarning?: boolean;
  submitLabel: string;
};

export function EventFormFields({
  defaultValues,
  pending,
  pendingLabel,
  showSlugChangeWarning = false,
  submitLabel,
}: EventFormFieldsProps) {
  const [slug, setSlug] = useState(defaultValues?.slug ?? "");
  const [slugWasEdited, setSlugWasEdited] = useState(Boolean(defaultValues));

  function handleNameChange(name: string) {
    if (!slugWasEdited) {
      setSlug(suggestEventSlug(name));
    }
  }

  return (
    <>
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Nome</span>
        <input
          name="name"
          type="text"
          required
          maxLength={200}
          autoComplete="off"
          defaultValue={defaultValues?.name}
          onChange={(event) => handleNameChange(event.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          placeholder="Ex.: Casamento Ana e João"
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium text-slate-700">
          Endereço da página do evento
        </span>
        <div className="mt-2 flex rounded-xl border border-slate-300 bg-white focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-100">
          <span className="flex items-center border-r border-slate-200 px-3 text-sm text-slate-500">
            /e/
          </span>
          <input
            name="slug"
            type="text"
            required
            maxLength={100}
            pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
            value={slug}
            onChange={(event) => {
              setSlugWasEdited(true);
              setSlug(event.target.value.toLowerCase());
            }}
            className="min-w-0 flex-1 rounded-r-xl px-4 py-3 outline-none"
            placeholder="casamento-ana-joao"
          />
        </div>
        {showSlugChangeWarning ? (
          <span className="mt-2 block text-xs text-amber-700">
            Alterar este endereço invalida links e QR Codes distribuídos
            anteriormente.
          </span>
        ) : (
          <span className="mt-2 block text-xs text-slate-500">
            Use letras minúsculas, números e hífens.
          </span>
        )}
      </label>

      <label className="block">
        <span className="text-sm font-medium text-slate-700">
          Data do evento
        </span>
        <input
          name="eventDate"
          type="date"
          required
          defaultValue={defaultValues?.eventDate}
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
        />
      </label>

      <label className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
        <input
          name="showLocation"
          type="checkbox"
          defaultChecked={defaultValues?.showLocation ?? true}
          className="mt-0.5 h-5 w-5 accent-emerald-700"
        />
        <span>
          <span className="block text-sm font-medium text-slate-700">Exibir localização e mapa</span>
          <span className="mt-1 block text-xs text-slate-500">
            Ao desmarcar, os convidados não verão o endereço nem o link do mapa. Os dados abaixo continuam salvos.
          </span>
        </span>
      </label>

      <label className="block">
        <span className="text-sm font-medium text-slate-700">Localização do evento</span>
        <input name="location" type="text" maxLength={500}
          defaultValue={defaultValues?.location ?? ""}
          placeholder="Ex.: Espaço Jardim, Rua das Flores, 123, São Paulo"
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" />
        <span className="mt-2 block text-xs text-slate-500">Opcional. Informe o local e o endereço para os convidados.</span>
      </label>

      <label className="block">
        <span className="text-sm font-medium text-slate-700">Link para abrir no mapa</span>
        <input name="mapsUrl" type="url" maxLength={2000}
          defaultValue={defaultValues?.mapsUrl ?? ""} placeholder="https://..."
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" />
        <span className="mt-2 block text-xs text-slate-500">Opcional. Cole um link do Google Maps, Waze, Apple Maps ou outro serviço. Sem link, usaremos a localização para buscar no Google Maps.</span>
      </label>

      <label className="block">
        <span className="text-sm font-medium text-slate-700">Limite padrão de acompanhantes por convidado</span>
        <input name="maxCompanions" type="number" min={0} max={2147483647} step={1}
          defaultValue={defaultValues?.maxCompanions ?? ""} placeholder="Ex.: 2"
          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" />
        <span className="mt-2 block text-xs text-slate-500">Sem contar o próprio convidado. Informe 0 para convites individuais. Deixe vazio para usar 10. Você pode substituir este padrão no cadastro de cada convidado.</span>
      </label>

      <fieldset className="space-y-5 rounded-2xl border border-slate-200 p-4 sm:p-5">
        <legend className="px-2 text-sm font-semibold text-slate-800">Convite e save the date</legend>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Mensagem da galeria</span>
          <textarea name="galleryMessage" rows={3} maxLength={1000}
            defaultValue={defaultValues?.galleryMessage ?? ""}
            placeholder="Ex.: Registre este momento e compartilhe sua foto com a família."
            className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" />
          <span className="mt-2 block text-xs text-slate-500">Opcional. Texto exibido na página do evento, abaixo do cabeçalho. Deixe vazio para não exibir.</span>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Texto do link para o save the date</span>
          <input name="saveTheDateLinkLabel" type="text" maxLength={200} autoComplete="off"
            defaultValue={defaultValues?.saveTheDateLinkLabel ?? ""}
            placeholder="Ex.: Save the date e confirmação de presença"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" />
          <span className="mt-2 block text-xs text-slate-500">Opcional. Link exibido na página do evento para o save the date. Deixe vazio para não exibir o link.</span>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Orientações sobre o evento</span>
          <textarea name="instructions" rows={5} maxLength={5000}
            defaultValue={defaultValues?.instructions ?? ""}
            placeholder="Ex.: traje, horário de chegada, estacionamento e outras informações para os convidados."
            className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" />
          <span className="mt-2 block text-xs text-slate-500">Opcional. Estas orientações aparecerão no convite/save the date.</span>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Mensagem do WhatsApp</span>
          <textarea name="whatsappMessage" rows={5} maxLength={3000}
            defaultValue={defaultValues?.whatsappMessage ?? DEFAULT_WHATSAPP_MESSAGE}
            className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" />
          <span className="mt-2 block text-xs text-slate-500">Use {"{nome}"} para o convidado, {"{evento}"} para o evento e {"{link}"} para o convite individual. Sem {"{link}"}, ele será incluído ao final. Deixe vazio para usar a mensagem padrão.</span>
        </label>
      </fieldset>

      <label className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
        <input
          name="isActive"
          type="checkbox"
          defaultChecked={defaultValues?.isActive ?? true}
          className="mt-0.5 h-5 w-5 accent-emerald-700"
        />
        <span>
          <span className="block text-sm font-medium text-slate-700">
            Evento ativo
          </span>
          <span className="mt-1 block text-xs text-slate-500">
            Enquanto estiver ativo, convidados poderão abrir a página e enviar
            fotos. Ao desativar, verão a página de encerramento abaixo.
          </span>
        </span>
      </label>

      <fieldset className="space-y-5 rounded-2xl border border-slate-200 p-4 sm:p-5">
        <legend className="px-2 text-sm font-semibold text-slate-800">
          Página de encerramento
        </legend>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">
            Mensagem de agradecimento
          </span>
          <textarea
            name="closingMessage"
            required
            maxLength={1000}
            rows={4}
            defaultValue={
              defaultValues?.closingMessage ?? DEFAULT_EVENT_CLOSING_MESSAGE
            }
            className="mt-2 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">
            Fotos disponíveis até
          </span>
          <input
            name="availabilityUntil"
            type="date"
            defaultValue={defaultValues?.availabilityUntil ?? ""}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          />
          <span className="mt-2 block text-xs text-slate-500">
            Opcional. A data será exibida aos convidados; ela não exclui os
            arquivos automaticamente.
          </span>
        </label>

        <label className="block">
          <span className="text-sm font-medium text-slate-700">
            Contato do organizador
          </span>
          <input
            name="organizerContact"
            type="text"
            maxLength={300}
            autoComplete="off"
            defaultValue={defaultValues?.organizerContact ?? ""}
            placeholder="Ex.: fotos@exemplo.com ou (11) 99999-9999"
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          />
          <span className="mt-2 block text-xs text-amber-700">
            Opcional. Este texto ficará visível publicamente quando o evento
            estiver encerrado.
          </span>
        </label>
      </fieldset>

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-emerald-700 px-5 py-3 font-medium text-white hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? pendingLabel : submitLabel}
      </button>
    </>
  );
}
