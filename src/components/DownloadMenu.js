import React, { useEffect, useRef, useState } from 'react';
import { getSortedVersions } from '../data/versions';

const downloadableVersions = getSortedVersions().filter(version =>
  version.releases?.some(release => release.downloadUrl)
);

const DownloadMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedVersion, setSelectedVersion] = useState(
    downloadableVersions[0]?.version || ''
  );
  const [selectedReleaseIndex, setSelectedReleaseIndex] = useState('0');
  const menuRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleClickOutside = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const versionData = downloadableVersions.find(item => item.version === selectedVersion);
  const releases = versionData?.releases.filter(release => release.downloadUrl) || [];
  const selectedRelease = releases[Number(selectedReleaseIndex)] || releases[0];

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="quick-download-menu"
        onClick={() => setIsOpen(open => !open)}
        className="inline-flex items-center justify-center text-center bg-emerald-500 text-white font-extrabold text-lg uppercase tracking-wider py-4 px-10 rounded-xl transition-all duration-150 border-b-[4px] border-emerald-700 hover:bg-emerald-600 active:border-b-0 active:translate-y-1 active:shadow-inner shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-emerald-300 dark:bg-emerald-600 dark:border-emerald-800 dark:hover:bg-emerald-700 dark:focus:ring-emerald-900"
      >
        Descargar
      </button>

      {isOpen && (
        <div
          id="quick-download-menu"
          role="dialog"
          aria-label="Descarga rápida del modpack"
          className="absolute left-1/2 top-full z-30 mt-3 w-[min(90vw,24rem)] -translate-x-1/2 rounded-xl border border-gray-200 bg-white p-5 text-left shadow-2xl dark:border-gray-700 dark:bg-gray-800"
        >
          <h2 className="mb-4 text-lg font-bold text-gray-900 dark:text-white">
            Descarga rápida
          </h2>
          <label
            htmlFor="minecraft-version"
            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Versión de Minecraft
          </label>
          <select
            id="minecraft-version"
            value={selectedVersion}
            onChange={event => {
              setSelectedVersion(event.target.value);
              setSelectedReleaseIndex('0');
            }}
            className="mb-4 w-full rounded-lg border border-gray-300 bg-white p-2.5 text-gray-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          >
            {downloadableVersions.map(version => (
              <option key={version.version} value={version.version}>
                Minecraft {version.version}
              </option>
            ))}
          </select>

          <label
            htmlFor="modpack-version"
            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            Versión del modpack
          </label>
          <select
            id="modpack-version"
            value={selectedRelease ? selectedReleaseIndex : ''}
            onChange={event => setSelectedReleaseIndex(event.target.value)}
            disabled={!releases.length}
            className="mb-4 w-full rounded-lg border border-gray-300 bg-white p-2.5 text-gray-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-60 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          >
            {releases.map((release, index) => (
              <option key={`${release.version}-${index}`} value={index}>
                {release.version}{release.isBeta ? ' (BETA)' : ''}
              </option>
            ))}
          </select>

          <div className="flex gap-3">
            {selectedRelease?.downloadUrl && (
              <a
                href={selectedRelease.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-lg bg-emerald-600 px-4 py-2 text-center font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                Modrinth
              </a>
            )}
            {selectedRelease?.curseforgeUrl && (
              <a
                href={selectedRelease.curseforgeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-lg bg-orange-600 px-4 py-2 text-center font-semibold text-white transition-colors hover:bg-orange-700"
              >
                CurseForge
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DownloadMenu;
