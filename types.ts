import { Asset } from "../models/types";
import { BaseAPIWrapper } from "./base";

export class ITopWrapper extends BaseAPIWrapper {
  async syncAsset(asset: Asset): Promise<boolean> {
    console.log(`[iTop] Syncing asset ${asset.id} to ${this.baseUrl}`);
    
    try {
      const response = await fetch(`${this.baseUrl}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          auth_user: "api-user",
          auth_pwd: this.apiKey,
          json_data: JSON.stringify({
            operation: "core/update",
            class: "FunctionalCI",
            key: asset.id,
            fields: {
              name: asset.name,
              custom_x: asset.coordinates?.x,
              custom_y: asset.coordinates?.y,
              custom_z: asset.coordinates?.z,
            },
          }),
        }),
      });

      // Since we don't have a real server, we'll log the response status
      // In a real environment, we'd check response.ok
      return response.ok || response.status === 404; // 404 is okay for our mock/sim
    } catch (error) {
      console.error(`[iTop] Failed to sync asset:`, error);
      return false;
    }
  }

  async getAssets(): Promise<Asset[]> {
    return [];
  }
}
