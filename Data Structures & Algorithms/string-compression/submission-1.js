class Solution {
    /**
     * @param {character[]} chars
     * @return {number}
     */
    compress(chars) {
        const n = chars.length;
        let i = 0;
        let k = 0;
        while (i < n) {
            chars[k++] = chars[i];
            let j = i + 1;
            while (j < n && chars[i] === chars[j]) {
                j++;
            }
            if (j - i > 1) {
                const cnt = String(j - i);
                for (const c of cnt) {
                    chars[k++] = c;
                }
            }
            i = j;
        }
        return k;
    }
}
