import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type A11yFontSize = 100 | 115 | 130 | 145;
export type A11ySpacing = 'normal' | 'medium' | 'large';
export type A11yFont = 'default' | 'sans';
export type A11yTheme = 'default' | 'bw' | 'wb' | 'blue';

export interface A11ySettings {
  enabled: boolean;
  fontSize: A11yFontSize;
  spacing: A11ySpacing;
  font: A11yFont;
  theme: A11yTheme;
  underlineLinks: boolean;
  hideImages: boolean;
}

const STORAGE_KEY = 'doctorli-a11y';

export const DEFAULT_A11Y_SETTINGS: A11ySettings = {
  enabled: false,
  fontSize: 100,
  spacing: 'normal',
  font: 'default',
  theme: 'default',
  underlineLinks: false,
  hideImages: false,
};

const FONT_SIZES: A11yFontSize[] = [100, 115, 130, 145];
const SPACINGS: A11ySpacing[] = ['normal', 'medium', 'large'];
const FONTS: A11yFont[] = ['default', 'sans'];
const THEMES: A11yTheme[] = ['default', 'bw', 'wb', 'blue'];

const loadSettings = (): A11ySettings => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_A11Y_SETTINGS;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return DEFAULT_A11Y_SETTINGS;
    const data = parsed as Partial<Record<keyof A11ySettings, unknown>>;
    return {
      enabled: typeof data.enabled === 'boolean' ? data.enabled : DEFAULT_A11Y_SETTINGS.enabled,
      fontSize: FONT_SIZES.includes(data.fontSize as A11yFontSize)
        ? (data.fontSize as A11yFontSize)
        : DEFAULT_A11Y_SETTINGS.fontSize,
      spacing: SPACINGS.includes(data.spacing as A11ySpacing)
        ? (data.spacing as A11ySpacing)
        : DEFAULT_A11Y_SETTINGS.spacing,
      font: FONTS.includes(data.font as A11yFont)
        ? (data.font as A11yFont)
        : DEFAULT_A11Y_SETTINGS.font,
      theme: THEMES.includes(data.theme as A11yTheme)
        ? (data.theme as A11yTheme)
        : DEFAULT_A11Y_SETTINGS.theme,
      underlineLinks:
        typeof data.underlineLinks === 'boolean'
          ? data.underlineLinks
          : DEFAULT_A11Y_SETTINGS.underlineLinks,
      hideImages:
        typeof data.hideImages === 'boolean'
          ? data.hideImages
          : DEFAULT_A11Y_SETTINGS.hideImages,
    };
  } catch {
    return DEFAULT_A11Y_SETTINGS;
  }
};

interface AccessibilityContextValue {
  settings: A11ySettings;
  setSettings: (partial: Partial<A11ySettings>) => void;
  toggleEnabled: () => void;
  reset: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettingsState] = useState<A11ySettings>(loadSettings);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // localStorage may be unavailable
    }
  }, [settings]);

  useEffect(() => {
    const root = document.documentElement;

    if (settings.enabled) {
      root.setAttribute('data-a11y', 'on');
      root.setAttribute('data-a11y-theme', settings.theme);
      root.setAttribute('data-a11y-spacing', settings.spacing);
      root.setAttribute('data-a11y-font', settings.font);
      root.classList.toggle('a11y-underline-links', settings.underlineLinks);
      root.classList.toggle('a11y-hide-images', settings.hideImages);
      root.style.fontSize = `${settings.fontSize}%`;
    } else {
      root.removeAttribute('data-a11y');
      root.removeAttribute('data-a11y-theme');
      root.removeAttribute('data-a11y-spacing');
      root.removeAttribute('data-a11y-font');
      root.classList.remove('a11y-underline-links', 'a11y-hide-images');
      root.style.fontSize = '';
    }
  }, [settings]);

  const setSettings = useCallback((partial: Partial<A11ySettings>) => {
    setSettingsState((prev) => ({ ...prev, ...partial }));
  }, []);

  const toggleEnabled = useCallback(() => {
    setSettingsState((prev) => ({ ...prev, enabled: !prev.enabled }));
  }, []);

  const reset = useCallback(() => {
    setSettingsState(DEFAULT_A11Y_SETTINGS);
  }, []);

  return (
    <AccessibilityContext.Provider value={{ settings, setSettings, toggleEnabled, reset }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useA11y = (): AccessibilityContextValue => {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useA11y must be used within AccessibilityProvider');
  }
  return ctx;
};
