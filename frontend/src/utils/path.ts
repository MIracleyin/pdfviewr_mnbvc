const POSIX_ABSOLUTE_PATH = /^\/[^\0]*$/;

/**
 * 检查字符串是否为 POSIX 绝对路径。
 *
 * @param value - 待校验的路径字符串。
 * @returns 若路径以 "/" 开头且不包含空字符，则返回 true。
 */
export const isPosixAbsolutePath = (value: string): boolean => POSIX_ABSOLUTE_PATH.test(value);


