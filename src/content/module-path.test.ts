import { describe, expect, it } from 'vitest';
import { moduleSteps, type ModuleStep } from './module-path.ts';
import { STUDY_MODULES, STUDY_BY_ID } from './study.ts';
import { ASSESSMENT_BY_MODULE } from './assessment.ts';

const kinds = (steps: ModuleStep[]) => steps.map((s) => s.kind);

describe('moduleSteps', () => {
  it('always begins with base theory, advanced theory, then the simulation', () => {
    for (const module of STUDY_MODULES) {
      const steps = moduleSteps(module);
      expect(kinds(steps).slice(0, 3)).toEqual([
        'theory-base',
        'theory-advanced',
        'simulation',
      ]);
    }
  });

  it('numbers steps consecutively from zero', () => {
    for (const module of STUDY_MODULES) {
      const steps = moduleSteps(module);
      expect(steps.map((s) => s.index)).toEqual(steps.map((_, i) => i));
    }
  });

  it('emits one lab step per declared lab, in module order, with its id', () => {
    const hashing = STUDY_BY_ID.get('hashing')!;
    const labSteps = moduleSteps(hashing).filter((s) => s.kind === 'lab');
    expect(labSteps.map((s) => s.labId)).toEqual([...hashing.labIds]);
    expect(labSteps.map((s) => s.labId)).toEqual(['hashing', 'hmac']);
  });

  it('omits lab steps when the module declares none', () => {
    const jwt = STUDY_BY_ID.get('jwt')!;
    expect(jwt.labIds).toHaveLength(0);
    expect(moduleSteps(jwt).some((s) => s.kind === 'lab')).toBe(false);
  });

  it('appends an assessment step only when the module has exercises, always last', () => {
    for (const module of STUDY_MODULES) {
      const steps = moduleSteps(module);
      const hasAssessment = ASSESSMENT_BY_MODULE.has(module.id);
      expect(steps.some((s) => s.kind === 'assessment')).toBe(hasAssessment);
      if (hasAssessment) {
        expect(steps[steps.length - 1]!.kind).toBe('assessment');
      }
    }
  });

  it('never emits a step whose target content is missing', () => {
    for (const module of STUDY_MODULES) {
      for (const step of moduleSteps(module)) {
        if (step.kind === 'lab') {
          expect(module.labIds).toContain(step.labId);
        }
        if (step.kind === 'assessment') {
          expect(ASSESSMENT_BY_MODULE.has(module.id)).toBe(true);
        }
      }
    }
  });
});
