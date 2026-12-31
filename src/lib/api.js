export async function fetchContent() {
  try {
    const response = await fetch("/content.json");
    if (response.ok) {
      return await response.json();
    }
  } catch {
    // fall back to bundled default content
  }
  return null;
}
