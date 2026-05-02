import { WarehouseOptimizer } from "./src/engine/optimizer";
import { Container, Asset } from "./src/models/types";
import { ITopWrapper } from "./src/api/itop";
import { HaloWrapper } from "./src/api/halo";
import { ITSMProvider } from "./src/api/base";

const server = Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/optimize" && req.method === "POST") {
      try {
        const body = await req.json() as { 
          container: Container; 
          assets: Asset[];
          sync_provider?: 'itop' | 'halo';
          provider_url?: string;
          provider_key?: string;
        };
        
        const { container, assets, sync_provider, provider_url, provider_key } = body;

        if (!container || !assets) {
          return new Response(JSON.stringify({ error: "Missing container or assets" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        // 1. Calculate optimal placement
        const optimizedAssets = WarehouseOptimizer.optimizePlacement(container, assets);

        // 2. Optional Synchronization
        let syncStatus = "not_requested";
        if (sync_provider && provider_url && provider_key) {
          let provider: ITSMProvider;
          if (sync_provider === 'itop') {
            provider = new ITopWrapper(provider_url, provider_key);
          } else {
            provider = new HaloWrapper(provider_url, provider_key);
          }

          const syncPromises = optimizedAssets.map(asset => provider.syncAsset(asset));
          const results = await Promise.allSettled(syncPromises);
          syncStatus = results.every(r => r.status === 'fulfilled' && r.value) ? "success" : "partial_failure";
        }

        return new Response(JSON.stringify({
          success: true,
          container_id: container.id,
          placed_count: optimizedAssets.length,
          sync_status: syncStatus,
          assets: optimizedAssets
        }), {
          headers: { "Content-Type": "application/json" },
        });
      } catch (e) {
        return new Response(JSON.stringify({ error: "Invalid request body" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
    }

    return new Response("Geo-Asset Twin Optimizer API. Use POST /optimize", { status: 200 });
  },
});

console.log(`Listening on http://localhost:${server.port}...`);
