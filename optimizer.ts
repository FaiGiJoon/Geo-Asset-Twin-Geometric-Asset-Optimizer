import { Asset } from "../models/types";
import { BaseAPIWrapper } from "./base";

export class HaloWrapper extends BaseAPIWrapper {
  async syncAsset(asset: Asset): Promise<boolean> {
    console.log(`[HaloITSM] Syncing asset ${asset.id} to ${this.baseUrl}`);
    
    try {
      const response = await fetch(`${this.baseUrl}/Asset`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: asset.id,
          asset_name: asset.name,
          field_geometric_x: asset.coordinates?.x,
          field_geometric_y: asset.coordinates?.y,
          field_geometric_z: asset.coordinates?.z,
        }),
      });

      return response.ok || response.status === 404;
    } catch (error) {
      console.error(`[HaloITSM] Failed to sync asset:`, error);
      return false;
    }
  }

  async getAssets(): Promise<Asset[]> {
    return [];
  }
}
