/** true when the scene note names an actual hazard */
export function hasHazard(hazards: string): boolean {
  const text = hazards.replace(/^Scene safety and hazards:\s*/i, "").trim();
  return !!text && !/^(none|no hazards|none mentioned)/i.test(text);
}
