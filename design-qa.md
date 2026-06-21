**Comparison Context**
- Placement reference: `C:\Users\Administrator\AppData\Local\Temp\codex-clipboard-0a47d133-63d6-48ce-8bbf-8c05de266d53.png`
- Garment source archive: `C:\Users\Administrator\Desktop\效果图素材.zip`
- Desktop evidence: `qa/placement-left-chest.png`, `qa/placement-right-chest.png`, `qa/placement-upper-back.png`
- Mobile evidence: `qa/design-mobile-cdp.png`
- Viewports: 1440 x 1000 desktop; 390 x 844 mobile

**Findings**
- Left chest and right chest use equal-sized, mathematically mirrored bounds.
- Sleeve placement has been removed from every garment type.
- Upper back switches to the product's back image and uses a broad upper-back print area.
- Desktop renders the garment and on-model previews together; model placement uses a separate vertical calibration appropriate to portrait photography.
- Mobile renders only the garment preview and has no horizontal overflow.
- All eight supplied garment categories expose the same three placement choices.

**Known Local-Only UI**
- The Clerk development-key configuration prompt appears in local screenshots. It is unrelated to the design workflow and is not part of the production interface when production Clerk keys are configured.

**Verification**
- Desktop viewport width and document scroll width both measured 1434px after browser chrome allocation.
- Mobile viewport, body width, and scroll width all measured 390px.
- Production build completed successfully.

final result: passed
