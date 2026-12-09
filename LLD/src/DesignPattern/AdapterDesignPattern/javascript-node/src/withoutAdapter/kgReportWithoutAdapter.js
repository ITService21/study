/**
 * THE PROBLEM (before the Adapter Pattern): the client converts pounds to kg by itself.
 * Every client that touches a weight machine copies this conversion, and every
 * client is coupled to the pound-based interface.
 */
export function printKgReportWithoutAdapter(weightMachine) {
  const kg = Number((weightMachine.getWeightInPound() * 0.45).toFixed(2)); // conversion leaks into the client
  return `Report (client converts by itself): ${kg} kg`;
}
