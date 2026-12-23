/** E-BIKE・E-MOPED と「+¥1,000」を行の途中で折らない（12/23）。字は変えない。set:html で使う（渡すのは自分の文だけ）。[[ ]] で囲んだ所は赤い太字（W185） */
export const nw = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/E-(?:BIKE|MOPED)|\+¥[\d,]+/g, '<span class="d8-nw">$&</span>').replace(/\[\[(.+?)\]\]/g, '<b class="duo__hot">$1</b>');
