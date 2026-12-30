# Shared Core Engine (v11 — Quota Saver Setup)

এই ফোল্ডারটি একবার আপনার GitHub রিপোর রুটে আপলোড করে রাখলে:
1. `.github/workflows/main.yml` (v11) নতুন যেকোনো **Lite Story ZIP** (যেখানে শুধু `src/Root.tsx`, `src/castConfig.ts`, `src/Backgrounds.tsx`, `src/fullData.ts`, আর `public/voice.mp3` থাকবে) অটোমেটিক এই `shared_engine/`-এর সাথে মার্জ করে রেন্ডার করবে।
2. পুরোনো বা ফুল Self-Contained ZIP আপলোড করলেও ১০০% আগের মতোই কাজ করবে (ZIP-এর নিজস্ব ফাইল সবসময় প্রাধান্য পাবে)।
3. `grid` মোডে এখন ডিফল্টভাবে প্রতি পেজে **৬টি শট (৩×২)** করে Contact Sheet PDF তৈরি হবে, যাতে ১০০ শটের PDF ৫১ পেজের বদলে মাত্র ~১৭ পেজেই ধরে এবং AI লিমিট ৭০% বাঁচে।
