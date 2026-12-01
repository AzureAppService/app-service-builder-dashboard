const regions = ['Americas', 'Europe', 'Asia Pacific'];
const channels = ['Direct', 'Marketplace', 'Partner'];
const accounts = ['Aster Studio', 'Fieldwork Co.', 'Atlas Goods', 'Juniper Home',
  'Forma Supply', 'Arbor Works', 'Solstice Lab', 'Mosaic Design'];

export async function loadDashboard() {
  const rows = Array.from({ length: 6 }, (_, month) =>
    Array.from({ length: 14 + month * 3 }, (_, order) => ({
      id: `NS-${10000 + month * 40 + order}`,
      date: `2026-0${month + 1}-${String(order + 1).padStart(2, '0')}`,
      account: accounts[(month * 3 + order) % accounts.length],
      region: regions[(Math.floor(order / 3) + month) % regions.length],
      channel: channels[(order * 2 + month) % channels.length],
      status: (order + month * 3) % 13 === 0 ? 'Refunded' :
        (order + month) % 6 === 0 ? 'Pending' : 'Paid',
      amount: 9500 + ((month * 8911 + order * 8287) % 41000) +
        ((month * 1691 + order * 211) % 9000),
    }))).flat().reverse();
  return { rows, state: 'demo' };
}
