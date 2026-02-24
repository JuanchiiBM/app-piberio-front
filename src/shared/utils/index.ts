/**
 * Shared Utilities
 * 
 * Utility functions shared across modules.
 * 
 * Following React Native Skills rules:
 * - Hoist expensive object creation (Intl formatters, etc.) to module scope
 * - Keep utilities pure and testable
 */

// Example: Currency formatter (hoisted to module scope per rules)
// const currencyFormatter = new Intl.NumberFormat('en-US', {
//   style: 'currency',
//   currency: 'USD',
// });

// export const formatCurrency = (amount: number) => currencyFormatter.format(amount);
