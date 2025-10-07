import { by, device, element, expect } from 'detox';

describe('Posts Flow', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should display posts list', async () => {
    await expect(element(by.id('posts-list'))).toBeVisible();
  });

  it('should filter posts by search query', async () => {
    await element(by.id('search-input')).typeText('test');
    await expect(element(by.text('Test Post'))).toBeVisible();
  });

  it('should create new post offline', async () => {
    await device.setURLBlacklist(['.*']);
    await element(by.id('create-post-button')).tap();
    await element(by.id('title-input')).typeText('Offline Post');
    await element(by.id('content-input')).typeText('Created while offline');
    await element(by.id('save-button')).tap();
    await expect(element(by.text('Offline Post'))).toBeVisible();
  });
});
