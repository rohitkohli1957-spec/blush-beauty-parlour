# CLIP image search POC

A standalone static browser demonstration that leaves the Flutter and FastAPI app unchanged.

## Run locally
`cd poc/clip-image-search && python -m http.server 8000`, then open http://localhost:8000.

The page displays ten original vector illustrations. Press Search to download CLIP ViT-B/32 quantized vision and text encoders (approximately 154 MB of weights plus WASM/runtime). All inference is local using Transformers.js v3.8.1 and ONNX WASM. The vision encoder converts the image pixels to 512-dimensional embeddings once per session; the text encoder embeds each query. Both vectors are L2 normalized, and ranked by cosine similarity. Image captions are not fed into the model. No API, database, pretuned custom weights, or fake scores are used.

## Example queries
- red car
- a hot cup of coffee
- snow covered mountains
- an animal with whiskers

Scores are cosine similarities in [-1,1], not calibrated probabilities. The original pretrained model is not fine-tuned on the sample set. Accuracy depends on model and query quality. Use a desktop Chrome/Edge browser with enough memory and Wi-Fi for first run.

Source model: https://huggingface.co/Xenova/clip-vit-base-patch32 (MIT). Transformers.js: https://huggingface.co/docs/transformers.js/v3.8.1/api/models.
