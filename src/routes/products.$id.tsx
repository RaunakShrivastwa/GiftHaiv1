import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import { ArrowRight, Check, Heart, Image as ImageIcon, QrCode, Sparkles, Star, Truck } from "lucide-react";
import { toast } from "sonner";
// import { QRCodeSVG } from "qrcode.react";

import { getProduct, GIFT_COVERS, PRODUCTS } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { Gift3DPreview } from "@/components/gift-3d-preview";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/products/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — Bloom & Bow` },
          { name: "description", content: loaderData.product.description },
        ]
      : [],
  }),
  component: ProductDetail,
  notFoundComponent: () => (
    <div className="max-w-xl mx-auto text-center py-32 px-6">
      <h1 className="font-serif text-4xl text-[var(--pink-900)]">Gift not found 💔</h1>
      <Link to="/products" className="mt-6 inline-block text-[var(--pink-600)] underline">Back to all gifts</Link>
    </div>
  ),
});

const QR_ADDON_PRICE = 5;

function ProductDetail() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();
  const navigate = useNavigate();

  const [coverId, setCoverId] = useState(GIFT_COVERS[0].id);
  const [message, setMessage] = useState("");
  const [qty, setQty] = useState(1);
  const [hasQR, setHasQR] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [zoomXY, setZoomXY] = useState({ x: 50, y: 50 });
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const cover = GIFT_COVERS.find((c) => c.id === coverId)!;
  const total = (product.price + cover.price + (hasQR ? QR_ADDON_PRICE : 0)) * qty;

  const qrValue = useMemo(() => {
    if (!hasQR) return undefined;
    const payload = { name: product.name, msg: message || "With love 💕", ts: Date.now() };
    return `bloombow://gift?${btoa(JSON.stringify(payload))}`;
  }, [hasQR, message, product.name]);

  const similar = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const onUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.size > 2 * 1024 * 1024) {
      toast.error("Please upload an image under 2MB");
      return;
    }
    const r = new FileReader();
    r.onload = () => setPhotoDataUrl(r.result as string);
    r.readAsDataURL(f);
  };

  const handleAdd = () => {
    add({
      productId: product.id,
      name: product.name,
      image: product.image,
      basePrice: product.price,
      coverId: cover.id,
      coverName: cover.name,
      coverPrice: cover.price,
      message,
      qrAddon: hasQR ? QR_ADDON_PRICE : 0,
      qty,
    });
    toast.success(`${product.name} added to cart 💕`);
  };

  const buyNow = () => {
    handleAdd();
    navigate({ to: "/checkout" });
  };

  return (
    <main className="w-full mx-auto px-4 sm:px-6 py-10">
      <div className="text-xs text-muted-foreground mb-6">
        <Link to="/" className="hover:text-[var(--pink-600)]">Home</Link> /{" "}
        <Link to="/products" className="hover:text-[var(--pink-600)]">Shop</Link> /{" "}
        <span className="text-[var(--pink-900)]">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Image with magnifier */}
        <div>
          <div
            className="relative aspect-square rounded-3xl overflow-hidden bg-[var(--pink-100)] shadow-[var(--shadow-soft)] cursor-zoom-in"
            onMouseEnter={() => setZoom(true)}
            onMouseLeave={() => setZoom(false)}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setZoomXY({
                x: ((e.clientX - r.left) / r.width) * 100,
                y: ((e.clientY - r.top) / r.height) * 100,
              });
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-300"
              style={zoom ? { transform: "scale(2)", transformOrigin: `${zoomXY.x}% ${zoomXY.y}%` } : undefined}
            />
            {product.tag && (
              <span className="absolute top-4 left-4 text-xs uppercase tracking-wider px-3 py-1.5 rounded-full bg-white/90 text-[var(--pink-700)] backdrop-blur">
                {product.tag}
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground text-center mt-2">🔍 Hover the image to zoom</p>
        </div>

        {/* Configure */}
        <div>
          <h1 className="font-serif text-3xl md:text-4xl text-[var(--pink-900)]">{product.name}</h1>
          <div className="flex items-center gap-3 mt-2 text-sm">
            <div className="flex items-center gap-1 text-[var(--pink-600)]">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              <span className="ml-1 text-foreground font-medium">{product.rating.toFixed(1)}</span>
            </div>
            <span className="text-muted-foreground">· {product.reviews} reviews</span>
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <div className="font-serif text-4xl text-[var(--pink-700)]">${total}</div>
            {(cover.price > 0 || hasQR) && (
              <span className="text-xs text-muted-foreground">
                ${product.price} + ${cover.price + (hasQR ? QR_ADDON_PRICE : 0)} add-ons × {qty}
              </span>
            )}
          </div>
          <p className="mt-5 text-sm text-foreground/80 leading-relaxed">{product.description}</p>

          {/* Gift covers */}
          <div className="mt-7">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-[var(--pink-900)]">Choose gift wrap</h3>
              <span className="text-xs text-muted-foreground">{cover.name}{cover.price > 0 ? ` +$${cover.price}` : " · Free"}</span>
            </div>
            <div className="flex gap-3 flex-wrap">
              {GIFT_COVERS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCoverId(c.id)}
                  title={c.name}
                  className={`relative w-12 h-12 rounded-2xl border-2 transition ${
                    coverId === c.id ? "border-[var(--pink-600)] scale-110" : "border-white shadow-sm"
                  }`}
                  style={{ background: c.swatch }}
                >
                  {coverId === c.id && (
                    <Check className="absolute inset-0 m-auto w-5 h-5 text-white drop-shadow" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Message */}
          <div className="mt-6">
            <label className="text-sm font-semibold text-[var(--pink-900)] flex items-center justify-between mb-2">
              <span>Your message (free) ✨</span>
              <span className="text-xs text-muted-foreground">{message.length}/180</span>
            </label>
            <textarea
              value={message}
              maxLength={180}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share what you feel… we'll handwrite it on a card."
              rows={3}
              className="w-full rounded-2xl border border-[var(--pink-200)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--pink-500)] resize-none"
            />
          </div>

          {/* Upload photo for QR */}
          <div className="mt-5">
            <div className="flex items-center justify-between p-4 rounded-2xl border border-[var(--pink-200)] bg-[var(--pink-50)]">
              <div className="flex items-start gap-3">
                <QrCode className="w-5 h-5 text-[var(--pink-600)] mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-[var(--pink-900)]">Add a QR keepsake (+${QR_ADDON_PRICE})</div>
                  <div className="text-xs text-muted-foreground">Generate a QR with your message{photoDataUrl ? " + photo" : ""}, attached to the gift.</div>
                </div>
              </div>
              <button
                onClick={() => setHasQR((v) => !v)}
                className={`relative w-11 h-6 rounded-full transition ${hasQR ? "bg-[var(--pink-600)]" : "bg-[var(--pink-200)]"}`}
              >
                <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition ${hasQR ? "left-5" : "left-0.5"}`} />
              </button>
            </div>

            {hasQR && (
              <div className="mt-3 flex items-center gap-4 p-3 rounded-2xl bg-white border border-[var(--pink-100)]">
                <div className="p-1.5 bg-white border border-[var(--pink-100)] rounded-lg">
                  {/* <QRCodeSVG value={qrValue!} size={72} fgColor="#831843" /> */}
                </div>
                <div className="flex-1">
                  <button
                    onClick={() => fileRef.current?.click()}
                    className="inline-flex items-center gap-2 text-xs px-3 py-2 rounded-full bg-[var(--pink-100)] text-[var(--pink-700)] font-medium"
                  >
                    <ImageIcon className="w-3.5 h-3.5" /> {photoDataUrl ? "Change photo" : "Upload a photo (optional)"}
                  </button>
                  <input ref={fileRef} type="file" accept="image/*" hidden onChange={onUpload} />
                  <div className="text-[10px] text-muted-foreground mt-1.5">QR encodes your message + photo link.</div>
                </div>
                {photoDataUrl && (
                  <img src={photoDataUrl} alt="upload" className="w-14 h-14 rounded-lg object-cover border border-[var(--pink-100)]" />
                )}
              </div>
            )}
          </div>

          {/* Qty + CTAs */}
          <div className="mt-7 flex items-center gap-3">
            <div className="flex items-center bg-white border border-[var(--pink-200)] rounded-full">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-10 h-10 text-[var(--pink-700)] font-semibold">−</button>
              <span className="w-10 text-center font-medium">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="w-10 h-10 text-[var(--pink-700)] font-semibold">+</button>
            </div>

            <Dialog>
              <DialogTrigger className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[var(--pink-300)] text-[var(--pink-700)] text-sm font-medium hover:bg-[var(--pink-50)]">
                <Sparkles className="w-4 h-4" /> 3D Gift Preview
              </DialogTrigger>
              <DialogContent className="max-w-lg bg-[var(--pink-50)]">
                <DialogHeader>
                  <DialogTitle className="font-serif text-2xl text-[var(--pink-900)]">Your gift, all wrapped up</DialogTitle>
                </DialogHeader>
                <div className="py-4">
                  <Gift3DPreview coverSwatch={cover.swatch} coverName={cover.name} qrValue={qrValue} />
                  {message && (
                    <div className="mt-4 mx-auto max-w-xs text-center text-sm italic text-[var(--pink-700)] bg-white rounded-2xl p-4 border border-[var(--pink-100)]">
                      "{message}"
                    </div>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              onClick={handleAdd}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white border-2 border-[var(--pink-600)] text-[var(--pink-700)] font-semibold hover:bg-[var(--pink-50)]"
            >
              <Heart className="w-4 h-4" /> Add to Cart
            </button>
            <button
              onClick={buyNow}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[var(--gradient-rose)] text-white font-semibold shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-glow)]"
            >
              Buy Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
            <Truck className="w-4 h-4 text-[var(--pink-600)]" /> Free shipping over $75 · Same-day local delivery
          </div>
        </div>
      </div>

      {/* Similar products */}
      {similar.length > 0 && (
        <section className="mt-20">
          <h2 className="font-serif text-2xl md:text-3xl text-[var(--pink-900)] mb-6">You may also love</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {similar.map((p) => (
              <Link key={p.id} to="/products/$id" params={{ id: p.id }} className="group">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[var(--pink-100)] shadow-sm group-hover:shadow-[var(--shadow-soft)] transition-shadow">
                  <img src={p.image} alt={p.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <h3 className="text-sm font-medium text-[var(--pink-900)] truncate">{p.name}</h3>
                  <span className="text-sm font-semibold text-[var(--pink-700)]">${p.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}