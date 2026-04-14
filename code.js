// Qonto Gradient Tool — Figma Plugin Backend
// Applies rendered gradient images from the UI into Figma.

figma.showUI(__html__, { width: 520, height: 620, themeColors: true });

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'apply-gradient') {
    const { imageBytes, width, height, name } = msg;

    // Decode the image
    const imageData = figma.createImage(new Uint8Array(imageBytes));

    const selection = figma.currentPage.selection;

    // Check if a frame (or frame-like node) is selected
    const selectedFrame = selection.length === 1 &&
      (selection[0].type === 'FRAME' || selection[0].type === 'COMPONENT' || selection[0].type === 'INSTANCE')
      ? selection[0]
      : null;

    if (selectedFrame) {
      // Apply gradient as an image fill inside the selected frame
      selectedFrame.fills = [{
        type: 'IMAGE',
        scaleMode: 'FILL',
        imageHash: imageData.hash,
      }];

      figma.currentPage.selection = [selectedFrame];
      figma.viewport.scrollAndZoomIntoView([selectedFrame]);
      figma.notify(`✨ Gradient applied to "${selectedFrame.name}"`);
    } else {
      // No frame selected — create a new rectangle on the canvas
      const rect = figma.createRectangle();
      rect.name = name || 'Qonto Gradient';
      rect.resize(width, height);

      // Center in viewport
      const viewport = figma.viewport.center;
      rect.x = viewport.x - width / 2;
      rect.y = viewport.y - height / 2;

      rect.fills = [{
        type: 'IMAGE',
        scaleMode: 'FILL',
        imageHash: imageData.hash,
      }];

      figma.currentPage.selection = [rect];
      figma.viewport.scrollAndZoomIntoView([rect]);
      figma.notify('✨ Gradient created as new layer');
    }
  }

  if (msg.type === 'cancel') {
    figma.closePlugin();
  }
};
