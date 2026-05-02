import { Asset, Container, Coordinates, Dimensions } from "../models/types";

export class WarehouseOptimizer {
  /**
   * Simple 3D Bin Packing heuristic (Greedy First Fit)
   * This algorithm attempts to place assets in the container by checking for the first available space.
   */
  static optimizePlacement(container: Container, assetsToPlace: Asset[]): Asset[] {
    const placedAssets: Asset[] = [];
    const containerDim = container.dimensions;

    // Sort assets by volume descending for better packing
    const sortedAssets = [...assetsToPlace].sort((a, b) => {
      const volA = a.dimensions.width * a.dimensions.height * a.dimensions.depth;
      const volB = b.dimensions.width * b.dimensions.height * b.dimensions.depth;
      return volB - volA;
    });

    for (const asset of sortedAssets) {
      const position = this.findPosition(containerDim, placedAssets, asset.dimensions);
      if (position) {
        placedAssets.push({
          ...asset,
          coordinates: position,
        });
      }
    }

    return placedAssets;
  }

  private static findPosition(
    containerDim: Dimensions,
    placedAssets: Asset[],
    assetDim: Dimensions
  ): Coordinates | null {
    // Basic greedy search with a small step (could be optimized)
    // In a real scenario, we'd use a more efficient data structure or algorithm like MaxRects
    // For this tool, we'll use a simplified shelf/layer approach or discrete grid search
    
    // We'll iterate through possible coordinates (x, y, z)
    // To keep it simple and performant for this demo, we'll use 1-unit increments
    for (let z = 0; z <= containerDim.depth - assetDim.depth; z++) {
      for (let y = 0; y <= containerDim.height - assetDim.height; y++) {
        for (let x = 0; x <= containerDim.width - assetDim.width; x++) {
          const potentialCoord = { x, y, z };
          if (!this.collides(potentialCoord, assetDim, placedAssets)) {
            return potentialCoord;
          }
        }
      }
    }

    return null;
  }

  private static collides(
    pos: Coordinates,
    dim: Dimensions,
    placedAssets: Asset[]
  ): boolean {
    for (const asset of placedAssets) {
      if (!asset.coordinates) continue;

      const otherPos = asset.coordinates;
      const otherDim = asset.dimensions;

      const xOverlap = pos.x < otherPos.x + otherDim.width && pos.x + dim.width > otherPos.x;
      const yOverlap = pos.y < otherPos.y + otherDim.height && pos.y + dim.height > otherPos.y;
      const zOverlap = pos.z < otherPos.z + otherDim.depth && pos.z + dim.depth > otherPos.z;

      if (xOverlap && yOverlap && zOverlap) {
        return true;
      }
    }
    return false;
  }
}
