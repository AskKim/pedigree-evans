/**
 * @license
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * PART 1 — FOR HUMANS: Metadata describing the Evans XML Importer & Writer Plugin package.
 * PART 2 — FOR AI / DEVELOPERS: Compiled entry metadata exported by `@askkim/pedigree-evans`.
 */

export interface PluginPackageManifest {
  readonly packageName: string;
  readonly version: string;
  readonly moduleId: string;
  readonly kind: 'route-cluster' | 'panel';
  readonly title: string;
  readonly defaultStatus: 'hidden';
  readonly hostDependencies: readonly string[];
  readonly sourceFileCount: number;
  readonly sourceFiles: readonly string[];
}

export const PLUGIN_MANIFEST: PluginPackageManifest = Object.freeze({
  packageName: '@askkim/pedigree-evans',
  version: '0.1.0-alpha.2',
  moduleId: 'evans',
  kind: 'panel',
  title: 'Evans XML Importer & Writer Plugin',
  defaultStatus: 'hidden',
  hostDependencies: Object.freeze([
  "@askkim/pedigree-host",
  "@domain/models",
  "@domain/importers/importerTypes"
]),
  sourceFileCount: 5,
  sourceFiles: Object.freeze([
  "src/domain/importers/evans/evansImporter.ts",
  "src/domain/importers/evans/evansPreview.ts",
  "src/domain/importers/evans/evansReader.ts",
  "src/domain/importers/evans/evansWriter.ts",
  "src/domain/importers/evans/evansXml.ts"
]),
});
