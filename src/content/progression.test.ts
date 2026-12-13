import { describe, expect, it } from 'vitest';
import {
  LAB_STAGE,
  MODULE_STAGE,
  PROGRESSION_STAGES,
  labsInStage,
  modulesInStage,
  moduleStage,
  stageIndex,
  type ProgressionStage,
} from './progression.ts';
import { STUDY_MODULES } from './study.ts';
import { LABS } from './labs.ts';

const STAGES = new Set<string>(PROGRESSION_STAGES);

describe('progression map (QA-FORM-05)', () => {
  it('declares a non-empty, ordered, duplicate-free stage list', () => {
    expect(PROGRESSION_STAGES.length).toBeGreaterThan(0);
    expect(new Set(PROGRESSION_STAGES).size).toBe(PROGRESSION_STAGES.length);
    PROGRESSION_STAGES.forEach((stage, index) => {
      expect(stageIndex(stage)).toBe(index);
    });
  });

  it('assigns every study module to a valid stage', () => {
    for (const module of STUDY_MODULES) {
      const stage = moduleStage(module.id);
      expect(stage, module.id).toBeDefined();
      expect(STAGES.has(stage as string), module.id).toBe(true);
    }
  });

  it('assigns every lab to a valid stage', () => {
    for (const lab of LABS) {
      const stage = LAB_STAGE[lab.id];
      expect(stage, lab.id).toBeDefined();
      expect(STAGES.has(stage as string), lab.id).toBe(true);
    }
  });

  it('has no dangling ids in the stage maps', () => {
    const moduleIds = new Set(STUDY_MODULES.map((m) => m.id));
    for (const id of Object.keys(MODULE_STAGE)) {
      expect(moduleIds.has(id), id).toBe(true);
    }
    const labIds = new Set(LABS.map((l) => l.id));
    for (const id of Object.keys(LAB_STAGE)) {
      expect(labIds.has(id), id).toBe(true);
    }
  });

  it('covers every stage with at least one module or lab', () => {
    for (const stage of PROGRESSION_STAGES) {
      const covered =
        modulesInStage(stage).length > 0 || labsInStage(stage).length > 0;
      expect(covered, stage).toBe(true);
    }
  });

  it('starts the study path from data representation', () => {
    // Il primo stadio che contiene un modulo di studio è «data».
    const studyStages = STUDY_MODULES.map((m) => moduleStage(m.id)).filter(
      (s): s is ProgressionStage => s !== undefined,
    );
    expect(studyStages.length).toBe(STUDY_MODULES.length);
    const minIndex = Math.min(...studyStages.map(stageIndex));
    expect(stageIndex('data')).toBe(minIndex);
  });
});
