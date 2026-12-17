export function placeLink(embedUrl: string) {
  const id = embedUrl.match(/!1s0x[0-9a-f]+(?:%3A|:)0x([0-9a-f]+)/i)
  if (id && !/^0+$/.test(id[1])) return `https://www.google.com/maps?cid=${BigInt(`0x${id[1]}`)}`
  const at = embedUrl.match(/!2d(-?\d+(?:\.\d+)?)!3d(-?\d+(?:\.\d+)?)/)
  return at ? `https://www.google.com/maps/dir/?api=1&destination=${at[2]},${at[1]}` : ''
}
