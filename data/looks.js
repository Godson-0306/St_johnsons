// Edit names and notes here. video: true uses /vid/<id>.mp4
export const looks = [
 ['wine','Wine rose waistcoat','Black-edged lapels, gold buttons and a beaded vine.'],
 ['grey','Slate double-breasted','Peak lapels, matching shirt and tie, butterfly pin.'],
 ['brown','Beaded asymmetric suit','Brown suiting with a hand-beaded black panel.'],
 ['rose','Black stone jacket','Peak lapels scattered with black stones.'],
 ['white','White ceremonial set','Pintucked front, black piping, printed hem.'],
 ['floral','Tonal floral dinner jacket','Black blooms on charcoal, shawl lapel.'],
 ['splatter','Paint-splatter blazer','Cream shawl-lapel jacket, finished in colour.'],
 ['crystal','Crystal shoulder tuxedo','Jacquard with a cascade of stones.'],
 ['yellow','Marigold floral jacket','Appliqué flowers across a shawl lapel.'],
 ['drape','Draped black jacket','Satin drape from shoulder to waist.'],
 ['runway','On the runway','The collection in motion.',true],
 ['street','Monochrome street sets','Relaxed tailoring in black and white.',true],
 ['beadline','Beadline jacket','Raised beadwork, close up.',true],
 ['tuxedo','Crystal tuxedo, in detail','Stonework and jacquard up close.',true],
 ['teal','Teal embellished suit','Jewelled lapels on deep teal.',true],
 ['regal','Regal beaded set','A portrait worked in gold beads.',true],
 ['pinstripe','Pinstripe wrap jacket','Finished with a white flower.',true],
 ['maroon','Wine double-breasted','White satin lapels and bow tie.',true],
 ['sketch','Sketch to garment','From drawing to finished piece.',true],
].map(([id,name,note,video])=>({id,name,note,video:!!video}));
export const wa = (t='Hello ST_JOHNSONS, I would like to make an enquiry.') =>
 `https://wa.me/2349014414707?text=${encodeURIComponent(t)}`;
