import type { ComponentType } from "react";
import type { Project } from "@/data/projects";
import { AppointmentSim } from "@/components/demos/AppointmentSim";
import { EmailTriageSim } from "@/components/demos/EmailTriageSim";
import { LeadCaptureSim } from "@/components/demos/LeadCaptureSim";
import { LeadTriageSim } from "@/components/demos/LeadTriageSim";

/** Maps a project's `demo` value to its interactive simulation. */
export const demoComponents: Record<NonNullable<Project["demo"]>, ComponentType> = {
  "email-triage": EmailTriageSim,
  "lead-capture": LeadCaptureSim,
  "lead-triage": LeadTriageSim,
  appointments: AppointmentSim,
};
