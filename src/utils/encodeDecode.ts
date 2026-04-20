import type { Project } from '../context/PlaygroundContext';

/**
 * Encodes a project object into a base64 string for URL sharing.
 */
export const encodeProject = (project: Partial<Project>): string => {
  const data = JSON.stringify({
    html: project.html,
    css: project.css,
    js: project.js,
    name: project.name,
    externalLibs: project.externalLibs
  });
  return btoa(data);
};

/**
 * Decodes a base64 string back into a project object.
 */
export const decodeProject = (encoded: string): Partial<Project> | null => {
  try {
    const decoded = atob(encoded);
    return JSON.parse(decoded);
  } catch (err) {
    console.error('Failed to decode project from URL:', err);
    return null;
  }
};
