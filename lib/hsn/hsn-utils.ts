// HSN Code utilities for GST compliance
export interface HSNCode {
  code: string;
  description: string;
  gstRate: number;
  cessRate?: number;
  category: string;
}

// Common HSN codes for manufacturing businesses
export const COMMON_HSN_CODES: HSNCode[] = [
  // Furniture and Fixtures
  { code: '9401', description: 'Seats (other than those of heading 9402), whether or not convertible into beds, and parts thereof', gstRate: 18, category: 'Furniture' },
  { code: '9403', description: 'Other furniture and parts thereof', gstRate: 18, category: 'Furniture' },
  
  // Electronics and Electrical
  { code: '8471', description: 'Automatic data processing machines and units thereof; magnetic or optical readers, machines for transcribing data onto data media in coded form and machines for processing such data, not elsewhere specified or included', gstRate: 18, category: 'Electronics' },
  { code: '8517', description: 'Electrical apparatus for line telephony or line telegraphy, including line telephone sets with cordless handsets and telecommunication apparatus for carrier-current line systems or for digital line systems', gstRate: 18, category: 'Electronics' },
  
  // Machinery and Equipment
  { code: '8422', description: 'Dish washing machines; machinery for cleaning or drying bottles or other containers; machinery for filling, closing, sealing, capsuling or labelling bottles, cans, boxes, bags or other containers', gstRate: 18, category: 'Machinery' },
  { code: '8431', description: 'Parts suitable for use solely or principally with the machinery of headings 8425 to 8430', gstRate: 18, category: 'Machinery' },
  
  // Textiles
  { code: '5205', description: 'Cotton yarn (other than sewing thread), containing 85% or more by weight of cotton, not put up for retail sale', gstRate: 12, category: 'Textiles' },
  { code: '5402', description: 'Synthetic filament yarn (other than sewing thread), not put up for retail sale, including synthetic monofilament of less than 67 decitex', gstRate: 12, category: 'Textiles' },
  
  // Chemicals
  { code: '2815', description: 'Hydroxide and peroxide of magnesium; oxides, hydroxides and peroxides, of strontium or barium', gstRate: 18, category: 'Chemicals' },
  { code: '2902', description: 'Cyclic hydrocarbons', gstRate: 18, category: 'Chemicals' },
  
  // Services
  { code: '9983', description: 'Other professional, technical and business services', gstRate: 18, category: 'Services' },
  { code: '9987', description: 'Other services', gstRate: 18, category: 'Services' },
];

export class HSNService {
  /**
   * Get HSN code details by code
   */
  static getHSNCode(code: string): HSNCode | undefined {
    return COMMON_HSN_CODES.find(hsn => hsn.code === code);
  }

  /**
   * Search HSN codes by description or category
   */
  static searchHSNCodes(query: string): HSNCode[] {
    const lowercaseQuery = query.toLowerCase();
    return COMMON_HSN_CODES.filter(hsn => 
      hsn.code.toLowerCase().includes(lowercaseQuery) ||
      hsn.description.toLowerCase().includes(lowercaseQuery) ||
      hsn.category.toLowerCase().includes(lowercaseQuery)
    );
  }

  /**
   * Get HSN codes by category
   */
  static getHSNCodesByCategory(category: string): HSNCode[] {
    return COMMON_HSN_CODES.filter(hsn => 
      hsn.category.toLowerCase() === category.toLowerCase()
    );
  }

  /**
   * Validate HSN code format
   */
  static validateHSNCode(code: string): boolean {
    // HSN codes are typically 4-8 digits
    const hsnRegex = /^\d{4,8}$/;
    return hsnRegex.test(code);
  }

  /**
   * Calculate GST amount based on HSN code and taxable amount
   */
  static calculateGST(taxableAmount: number, hsnCode: string): {
    cgst: number;
    sgst: number;
    igst: number;
    totalGST: number;
  } {
    const hsn = this.getHSNCode(hsnCode);
    if (!hsn) {
      throw new Error(`HSN code ${hsnCode} not found`);
    }

    const gstRate = hsn.gstRate / 100;
    const totalGST = taxableAmount * gstRate;
    
    // For inter-state transactions, use IGST
    // For intra-state transactions, use CGST + SGST
    const cgst = totalGST / 2; // Central GST
    const sgst = totalGST / 2; // State GST
    const igst = totalGST;     // Integrated GST

    return {
      cgst: Number(cgst.toFixed(2)),
      sgst: Number(sgst.toFixed(2)),
      igst: Number(igst.toFixed(2)),
      totalGST: Number(totalGST.toFixed(2)),
    };
  }

  /**
   * Get all available categories
   */
  static getCategories(): string[] {
    const categories = new Set(COMMON_HSN_CODES.map(hsn => hsn.category));
    return Array.from(categories).sort();
  }

  /**
   * Get GST rates by category
   */
  static getGSTRatesByCategory(category: string): number[] {
    const rates = new Set(
      COMMON_HSN_CODES
        .filter(hsn => hsn.category.toLowerCase() === category.toLowerCase())
        .map(hsn => hsn.gstRate)
    );
    return Array.from(rates).sort((a, b) => a - b);
  }
}

// GST calculation utilities
export class GSTCalculator {
  /**
   * Calculate GST for a product
   */
  static calculateProductGST(
    basePrice: number,
    hsnCode: string,
    isInterState: boolean = false
  ): {
    basePrice: number;
    cgst: number;
    sgst: number;
    igst: number;
    totalGST: number;
    finalPrice: number;
  } {
    const gst = HSNService.calculateGST(basePrice, hsnCode);
    
    return {
      basePrice,
      cgst: isInterState ? 0 : gst.cgst,
      sgst: isInterState ? 0 : gst.sgst,
      igst: isInterState ? gst.igst : 0,
      totalGST: gst.totalGST,
      finalPrice: basePrice + gst.totalGST,
    };
  }

  /**
   * Calculate reverse GST (extract GST from total amount)
   */
  static calculateReverseGST(
    totalAmount: number,
    gstRate: number
  ): {
    baseAmount: number;
    gstAmount: number;
  } {
    const rate = gstRate / 100;
    const baseAmount = totalAmount / (1 + rate);
    const gstAmount = totalAmount - baseAmount;

    return {
      baseAmount: Number(baseAmount.toFixed(2)),
      gstAmount: Number(gstAmount.toFixed(2)),
    };
  }
}

// Export utility functions
export const getHSNCode = HSNService.getHSNCode;
export const searchHSNCodes = HSNService.searchHSNCodes;
export const validateHSNCode = HSNService.validateHSNCode;
export const calculateGST = HSNService.calculateGST;
