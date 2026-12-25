// Small checks that any validator can reuse.

export function isObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isNonEmptyString(value: unknown): boolean {
    return typeof value === "string" && value.trim() !== "";
}

export function isPositiveInteger(value: unknown): boolean {
    return Number.isSafeInteger(value) && (value as number) > 0;
}

export function isEnumValue(enumType: Record<string, string>, value: unknown): boolean {
    return Object.values(enumType).includes(value as string);
}
