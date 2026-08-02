import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import SubpageHeader from "@/components/SubpageHeader";
import { updateDeliveryAddress } from "../actions";

export default async function AddressPage() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string })?.id!;
  const client = await prisma.client.findUnique({ where: { id: userId } });

  return (
    <div>
      <SubpageHeader eyebrow="Account" title="Delivery Address" />
      <div className="px-6">
        <p className="text-xs text-muted mb-5">
          Where should we send printed albums or physical deliverables for your sessions?
        </p>
        <form action={updateDeliveryAddress} className="space-y-4">
          <textarea
            name="deliveryAddress"
            defaultValue={client?.deliveryAddress ?? ""}
            className="input-field min-h-[110px] resize-none"
            placeholder="Street address, city, region, digital address (e.g. GA-123-4567)…"
          />
          <button type="submit" className="pill-btn-crimson w-full">
            Save Address
          </button>
        </form>
      </div>
    </div>
  );
}
