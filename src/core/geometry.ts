/** Square centimeters in one square meter. Inputs are expressed in cm. */
export const CM2_PER_M2 = 10000;

/** Area in m2 of a rectangle whose sides are given in cm. */
export function squareMeters(largeCm: number, widthCm: number): number {
	return (largeCm * widthCm) / CM2_PER_M2;
}
