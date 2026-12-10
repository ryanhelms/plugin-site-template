import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { configureDeploy } from '../scripts/configure-deploy.mjs';
import { validateDeployConfig } from '../scripts/validate-deploy-config.mjs';

describe('Local deployment configuration and validation', () => {
  it('blocks deployment while templated placeholders remain unless --allow-template is set', () => {
    const templateRoot = process.cwd();
    const strict = validateDeployConfig({ siteDir: templateRoot, allowTemplate: false, skipRulebook: true });
    expect(strict.ok).toBe(false);
    expect(strict.needsConfiguration).toBe(true);

    const allowed = validateDeployConfig({ siteDir: templateRoot, allowTemplate: true, skipRulebook: true });
    expect(allowed.ok).toBe(true);
  });

  it('configures templated files to repo-specific values and passes strict validation', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'site-template-cfg-'));
    try {
      for (const f of ['deploy.config.json', 'wrangler.jsonc', 'plugin.site.json', 'package.json', '.npmrc', 'index.html']) {
        fs.copyFileSync(path.join(process.cwd(), f), path.join(tmp, f));
      }
      const res = configureDeploy({
        siteDir: tmp,
        pluginName: 'my-cool-plugin',
        repository: 'https://github.com/ryanhelms/my-cool-plugin',
        customDomain: 'my-cool-plugin.helms.ai',
      });
      expect(res.ok).toBe(true);
      expect(res.config.configured).toBe(true);
      expect(res.config.cloudflare.workerName).toBe('my-cool-plugin-site');
      expect(res.config.cloudflare.customDomain).toBe('my-cool-plugin.helms.ai');

      const validated = validateDeployConfig({ siteDir: tmp, allowTemplate: false, skipRulebook: true });
      expect(validated.ok).toBe(true);
      expect(validated.needsUserAction).toBe(false);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});
