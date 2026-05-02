import { Asset } from "../models/types";

export interface ITSMProvider {
  syncAsset(asset: Asset): Promise<boolean>;
  getAssets(): Promise<Asset[]>;
}

export abstract class BaseAPIWrapper implements ITSMProvider {
  protected baseUrl: string;
  protected apiKey: string;

  constructor(baseUrl: string, apiKey: string) {
    this.baseUrl = baseUrl;
    this.apiKey = apiKey;
  }

  abstract syncAsset(asset: Asset): Promise<boolean>;
  abstract getAssets(): Promise<Asset[]>;
}
