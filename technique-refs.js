(function () {
  var TECHNIQUE_REFS = {
    "low-outer-forearm-block": {
      name: "Down Block (Low Outer Forearm Block)",
      korean: "Najunde Bakat Palmok Makgi (하단막기 / 낮은 바깥팔목 막기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 196, 198 to 199 (PDF pp. 198, 200 to 201)",
      tool: "Outer forearm (Bakat Palmok), p. 97",
      checks: [
        "Use the outer forearm only to intercept kicks or low punches aimed at the lower abdomen or below.",
        "Finish with the body half-facing the target (except in sitting or X-stance) and the reaction hand pulled sharply to the hip.",
        "Keep the blocking elbow slightly bent outward (about 15 degrees) with roughly one fist-width (~15 cm) between the under forearm and front thigh."
      ],
      mistakes: [
        "Turning full-facing at impact, which exposes the lower abdomen.",
        "Over-bending the elbow or blocking with the side of the fist or upper arm instead of the outer forearm.",
        "Using an inward trajectory from walking or L-stance (low forearm blocks travel outward)."
      ]
    },
    "rising-block": {
      name: "Rising Block (High Outer Forearm Rising Block)",
      korean: "Chookyo Makgi (상단막기 / 추켜막기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 217 to 218 (PDF pp. 219 to 220)",
      tool: "Outer forearm (Bakat Palmok), p. 97",
      checks: [
        "Maintain a full-facing posture toward the opponent at the moment of impact.",
        "Center the blocking forearm in front of the forehead with about 7 cm of clearance.",
        "Angle the forearm upward so downward attacks deflect off rather than stopping dead."
      ],
      mistakes: [
        "Holding the forearm too close to the forehead, allowing recoil to strike your own head.",
        "Holding the forearm flat/horizontal, which absorbs 100% of the downward striking force.",
        "Stopping off-center instead of directly over the center of the forehead."
      ]
    },
    "outer-forearm-block": {
      name: "Outer Forearm Block (Middle Section)",
      korean: "Kaunde Bakat Palmok Makgi (바깥팔목 막기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 194 to 195, 197, 208 to 209 (PDF pp. 196 to 197, 199, 210 to 211)",
      tool: "Outer forearm (Bakat Palmok), p. 97",
      checks: [
        "Finish with the fist at shoulder height (middle section) to protect the solar plexus and upper torso.",
        "Keep the body half-facing at impact so the torso stays narrow and the hip/abdomen twist backs the block.",
        "Rotate the forearm sharply right before contact while pulling the opposite fist back to the hip."
      ],
      mistakes: [
        "Stopping the blocking forearm short of the centerline or swinging far past the outer shoulder line.",
        "Dropping the fist below shoulder height or shrugging the blocking shoulder upward.",
        "Turning full-facing at impact instead of holding a half-facing posture."
      ]
    },
    "inner-forearm-block": {
      name: "Inner Forearm Block (Middle Section)",
      korean: "Kaunde An Palmok Makgi (안팔목 막기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 194 to 195, 197, 208 to 209 (PDF pp. 196 to 197, 199, 210 to 211)",
      tool: "Inner forearm (An Palmok), p. 97",
      checks: [
        "Always travel on an outward trajectory (p. 197 notes an inward block cannot be performed with the inner forearm).",
        "Finish with the fist at shoulder height (middle section) with the inner radial edge meeting the attack.",
        "Keep the body half-facing (or side-facing in L-stance, as in Chon-Ji Part 2)."
      ],
      mistakes: [
        "Using an inward sweeping motion instead of an outward trajectory.",
        "Failing to rotate the forearm at the end of the motion, leaving the palm facing the wrong way.",
        "Leaning forward over the front knee in L-stance instead of keeping 70/30 rear-leg weight."
      ]
    },
    "knifehand-guarding-block": {
      name: "Knife-Hand Guarding Block",
      korean: "Sonkal Daebi Makgi (손날 대비막기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 234 to 237 (Knife-hand p. 236; PDF pp. 236 to 239)",
      tool: "Knife-hand (Sonkal), p. 93",
      checks: [
        "Usually performed in L-stance or rear foot stance with the body half-facing at impact.",
        "Lead knife-hand blocks at middle section (fingertips at shoulder level) while the guarding knife-hand covers the solar plexus.",
        "Keep both hands slightly relaxed during transit and snap the wrists/forearms into focus right at impact."
      ],
      mistakes: [
        "Holding the arms fully extended or clenching tension too early, which sharply reduces speed (p. 235).",
        "Turning the guarding hand palm-down instead of facing the chest, preventing proper forearm rotation.",
        "Dropping the rear guarding hand down to the belt instead of protecting the solar plexus."
      ]
    },
    "forearm-guarding-block": {
      name: "Forearm Guarding Block",
      korean: "Palmok Daebi Makgi (팔목 대비막기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 234 to 235 (PDF pp. 236 to 237)",
      tool: "Outer forearm (Bakat Palmok), p. 97",
      checks: [
        "Uses the outer forearm by default unless inner forearm is specified; never performed as a low guarding block.",
        "Front fist finishes at shoulder height while the rear guarding fist sits in front of the solar plexus with the palm facing the chest.",
        "Keep the body half-facing in L-stance or rear foot stance."
      ],
      mistakes: [
        "Over-extending the arms or clenching the fists tightly during chamber, killing speed (p. 235).",
        "Letting the guarding fist face downward instead of toward the chest."
      ]
    },
    "twin-forearm-block": {
      name: "Twin Forearm Block",
      korean: "Sang Palmok Makgi (쌍팔목 막기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, p. 238 (PDF p. 240)",
      tool: "Outer forearms (Bakat Palmok), p. 97",
      checks: [
        "Defends simultaneous attacks from the front and side (the side middle block is the primary defense).",
        "Chiefly executed from L-stance or rear foot stance (almost never walking stance).",
        "Front arm executes a middle outer forearm block while the rear arm rises to protect the upper head/temple."
      ],
      mistakes: [
        "Treating the rising arm as the main block and letting the primary side block drift off-line.",
        "Over-rotating the shoulders full-facing instead of holding a compact L-stance alignment."
      ]
    },
    "twin-knifehand-block": {
      name: "Twin Knife-Hand Block",
      korean: "Sang Sonkal Makgi (쌍손날 막기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, p. 238 (PDF p. 240)",
      tool: "Knife-hands (Sonkal), p. 93",
      checks: [
        "Follows the same simultaneous front-and-side defense principle as the twin forearm block, using open knife-hands.",
        "Keep fingers tightly closed and thumbs tucked cleanly along the inner edge of the hands.",
        "Snap both arms into focus simultaneously with the stance drop."
      ],
      mistakes: [
        "Splaying the fingers or letting the thumbs stick out.",
        "Finishing the two hands out of sync so one arrives before the other."
      ]
    },
    "circular-block": {
      name: "Circular Block (Circle Block)",
      korean: "Dollimyo Makgi (돌리며 막기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 239 to 240 (PDF pp. 241 to 242)",
      tool: "Inner forearm (An Palmok) or outer forearm",
      checks: [
        "Scoops and redirects an incoming kick or punch along a smooth circular arc rather than colliding head-on.",
        "Keep the body balanced through the circular sweep and finish with a crisp hip snap at the end of the arc.",
        "Used prominently in Won-Hyo and Green Belt hand combinations."
      ],
      mistakes: [
        "Chopping the motion into straight, jerky segments instead of a continuous circular arc.",
        "Failing to scoop low enough or pulling the torso off balance during the sweep (p. 240)."
      ]
    },
    "pushing-block": {
      name: "Pushing Block (Push Block)",
      korean: "Miro Makgi (밀어 막기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 232 to 233 (PDF pp. 234 to 235)",
      tool: "Palm (Sonbadak), p. 92 (or double forearm)",
      checks: [
        "Designed to unbalance an opponent by pushing into and across the attacking limb with the palm.",
        "Drive forward from the hips and stance rather than pushing with arm strength alone.",
        "Keep the blocking elbow slightly bent so the wrist and shoulder stay structurally supported."
      ],
      mistakes: [
        "Slapping the attack lightly instead of driving through to break the opponent's balance.",
        "Over-reaching past your own base and losing posture."
      ]
    },
    "wedging-block": {
      name: "Wedging Block",
      korean: "Hechyo Makgi (헤쳐 막기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, p. 229 (PDF p. 231)",
      tool: "Outer forearms (or inner forearms / knife-hands)",
      checks: [
        "Breaks a twin punch or prevents a two-hand lapel, neck, or head grab by splitting both arms outward.",
        "Finish with the blocking tools separated by one shoulder width and elbows bent about 35 degrees outward.",
        "Keep the body full-facing in walking, sitting, or X-stance."
      ],
      mistakes: [
        "Swinging the arms too wide past shoulder width, opening the center of the chest (p. 229).",
        "Pulling the elbows straight back instead of driving forward and outward."
      ]
    },
    "x-block": {
      name: "X-Block (X-Fist / X-Knife-Hand Block)",
      korean: "Kyocha Makgi (교차 막기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 214, 219, 224 to 226 (PDF pp. 216, 221, 226 to 228)",
      tool: "Crossed forearms (X-Fist / X-Knife-Hand), p. 116",
      checks: [
        "High X-block: cross the wrists directly at the center of the forehead (not in front of the nose bridge, p. 219).",
        "Checking/low X-block: cross slightly higher than the elbows; both forearms share impact against a kick or downward strike.",
        "Keep the stance rooted and hips settled into the block."
      ],
      mistakes: [
        "Crossing the wrists too low in front of the face, leaving the forehead exposed (p. 219).",
        "Blocking with only one forearm instead of locking both crossed wrists together (p. 227)."
      ]
    },
    "double-forearm-block": {
      name: "Double Forearm Block (Augmented Block)",
      korean: "Doo Palmok Makgi / Geodeureo Makgi (두팔목 막기 / 거들어 막기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 211 to 212 (PDF pp. 213 to 214)",
      tool: "Outer forearm reinforced by the opposite fist/forearm, p. 116",
      checks: [
        "One of the strongest blocks in Taekwon-Do: the supporting fist braces the inside of the blocking forearm near the elbow/mid-forearm.",
        "Drive both arms together with hip and abdomen rotation, finishing half-facing.",
        "Used in Joong-Gun, Toi-Gye, and Choong-Moo."
      ],
      mistakes: [
        "Lifting the block upward from the hip instead of driving cleanly on the side plane (p. 212).",
        "Turning full-facing and failing to use the hip and abdominal muscles (p. 212)."
      ]
    },
    "pressing-block": {
      name: "Pressing Block (Palm Pressing Block)",
      korean: "Noollo Makgi (눌러 막기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 225 to 227 (PDF pp. 227 to 229)",
      tool: "Palm (Sonbadak), p. 92 (or X-fist)",
      checks: [
        "Executed against a low attack only, pressing the attacking foot or hand downward to kill its momentum.",
        "Drop body weight smoothly into the stance as the palm presses down.",
        "Keep the opposing hand chambered or ready to follow immediately with a counter."
      ],
      mistakes: [
        "Reaching downward with the torso and hunching forward instead of dropping the hips.",
        "Using a weak slap instead of a firm downward press."
      ]
    },
    "knifehand-low-block": {
      name: "Low Knife-Hand Block (Sudo Low Block)",
      korean: "Najunde Sonkal Makgi (낮은 손날 막기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 201 to 203 (PDF pp. 203 to 205)",
      tool: "Knife-hand (Sonkal), p. 93",
      checks: [
        "Targets the kicking shin/tibia or low punch with the outer edge of the open hand.",
        "Keep the body half-facing with roughly 15 cm between the palm and thigh and the elbow bent about 15 degrees outward (p. 201).",
        "Keep fingers tightly sealed and wrist straight."
      ],
      mistakes: [
        "Turning full-facing and exposing the lower abdomen.",
        "Bending the wrist or letting the fingers separate at impact."
      ]
    },
    "reverse-knifehand-block": {
      name: "Reverse Knife-Hand Block",
      korean: "Sonkal Dung Makgi (손날등 막기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 204, 211, 232 (PDF pp. 206, 213, 234)",
      tool: "Reverse knife-hand (Sonkal Dung), p. 93",
      checks: [
        "Blocks with the inner/thumb-side edge of the open hand (thumb tightly tucked under the palm).",
        "Typically moves outward (as in Joong-Gun's opening reverse knife-hand block in L-stance).",
        "Align the wrist straight so impact is supported by the forearm bone."
      ],
      mistakes: [
        "Leaving the thumb exposed along the striking/blocking edge.",
        "Over-extending the arm straight without a slight protective bend at the elbow."
      ]
    },
    "forefist-punch": {
      name: "Forefist Punch (Obverse / Reverse / Double)",
      korean: "Ap Joomuk Jirugi (앞주먹 지르기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 122 to 129 (PDF pp. 124 to 131)",
      tool: "Forefist (first two knuckles, Ap Joomuk), p. 90",
      checks: [
        "Target height: middle punch finishes at shoulder/solar plexus level; high punch at eye/philtrum level; low punch at umbilicus level (p. 122).",
        "Rotate the fist sharply at the final fraction of extension while pulling the reaction fist tightly to the hip.",
        "Keep the wrist completely straight so the first two knuckles align with the forearm."
      ],
      mistakes: [
        "Flaring the elbow out wide during transit instead of driving straight from the hip.",
        "Cocking the wrist up or down, or striking with the outer two knuckles instead of the forefist."
      ]
    },
    "upset-punch": {
      name: "Upset Punch (Twin Upset Punch)",
      korean: "Dwijibo Jirugi / Sang Dwijibo Jirugi (뒤집어 지르기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 136 to 137 (PDF pp. 138 to 139)",
      tool: "Forefist, palm facing upward (Ap Joomuk)",
      checks: [
        "Close-range strike delivered along an upward circular path to the abdomen or floating ribs.",
        "Keep the elbows about 5 cm from the ribs with the back of the fist facing downward and slightly higher than the elbow at impact (p. 136).",
        "Drive power from the knees, hips, and exhaling core."
      ],
      mistakes: [
        "Extending the arms straight out like a regular punch instead of keeping the tight close-range curve.",
        "Letting the fists drop below elbow height or flaring the elbows wide."
      ]
    },
    "knifehand-strike": {
      name: "Knife-Hand Strike (Inward / Outward Chop)",
      korean: "Sonkal Taerigi / Sonnal Chigi (손날 때리기 / 손날 치기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 163, 169 to 171 (PDF pp. 165, 171 to 173)",
      tool: "Knife-hand (Sonkal), p. 93",
      checks: [
        "Strike the neck artery, collarbone, or temple with the hardened outer edge of the hand.",
        "Keep the fingers tightly closed, slightly flexed at the tips, and the thumb folded cleanly across the palm.",
        "Snap the forearm and hip together at impact (coordination of knife-hand and hip, p. 173)."
      ],
      mistakes: [
        "Swinging with a stiff straight arm instead of whipping the elbow and forearm.",
        "Letting the fingers spread apart or bending the wrist backward on impact."
      ]
    },
    "reverse-knifehand-strike": {
      name: "Reverse Knife-Hand / Ridge-Hand Strike",
      korean: "Sonkal Dung Taerigi (손날등 때리기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 165, 176 (PDF pp. 167, 178)",
      tool: "Reverse knife-hand (Sonkal Dung), p. 93",
      checks: [
        "Tuck the thumb tightly under the palm so the inner index-knuckle ridge forms a solid striking edge.",
        "Target the side of the neck or temple along a crisp inward arc.",
        "Keep the opposite hand guarding or bracing as appropriate to the stance (p. 176)."
      ],
      mistakes: [
        "Leaving the thumb sticking out where it can jam or fracture on contact.",
        "Over-swinging past the centerline and losing balance."
      ]
    },
    "spear-finger": {
      name: "Straight Fingertip Thrust (Spear Finger)",
      korean: "Sun Sonkut Tulgi (선손끝 뚫기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 150 to 152 (PDF pp. 152 to 154)",
      tool: "Straight fingertips (Sun Sonkut), p. 94",
      checks: [
        "Align the fingertips tightly together (pulling the middle finger slightly back so tips form a unified plane) and tuck the thumb.",
        "Use the opposite palm to check or clear the opponent's attacking arm while thrusting (p. 152).",
        "Coordinate the hip thrust directly behind the straight wrist and forearm (p. 160)."
      ],
      mistakes: [
        "Treating the opposite hand as passive support under the elbow instead of an active check/block (p. 152).",
        "Spreading the fingers or bending the wrist on impact."
      ]
    },
    "backfist-strike": {
      name: "Back Fist Strike",
      korean: "Dung Joomuk Taerigi (등주먹 때리기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 170 to 172 (PDF pp. 172 to 174)",
      tool: "Back fist (first two knuckles, Dung Joomuk), p. 91",
      checks: [
        "Primarily targets the temple or philtrum with a fast whipping snap from the elbow.",
        "Keep the back fist half-facing the target with the arm slightly bent at impact (p. 170).",
        "Pull the reaction hand sharply to the hip or chest guard to accelerate the snap."
      ],
      mistakes: [
        "Locking the elbow straight out instead of snapping through with a slight bend.",
        "Swinging from the shoulder with a wide telegraph instead of whipping from the elbow."
      ]
    },
    "elbow-strike": {
      name: "Elbow Strike (Front / Side / Upper / Back)",
      korean: "Palkup Taerigi / Palkup Chigi (팔굽 때리기 / 팔굽 치기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 156 to 163 (PDF pp. 158 to 165)",
      tool: "Elbow (Palkup), p. 98",
      checks: [
        "Close-range power strike targeting the jaw, temple, solar plexus, or ribs.",
        "For upper/front elbow strikes, bring the opposite palm to the fist to reinforce impact and turn the body side-facing (p. 163).",
        "Keep the forearm folded tight to the biceps so the point of the elbow drives cleanly into the target."
      ],
      mistakes: [
        "Pointing the elbow inward away from the target line (p. 158).",
        "Dropping the fist too high or swinging loosely with an open elbow angle."
      ]
    },
    "palm-heel-strike": {
      name: "Palm Heel Strike (Rising / Double Palm)",
      korean: "Sonbadak Taerigi / Batangson Chigi (손바닥 때리기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 166, 220 (PDF pp. 168, 222)",
      tool: "Palm heel (Sonbadak), p. 92",
      checks: [
        "Pull the fingers back firmly so impact lands squarely on the hard base of the palm.",
        "Drive upward into the chin/nose (rising palm) or straight into the solar plexus/ribs (double palm).",
        "Back the strike with hip rotation and a settled stance."
      ],
      mistakes: [
        "Slapping with the flat fingers instead of striking with the base of the palm.",
        "Leaning back instead of driving weight into the target."
      ]
    },
    "arc-hand-strike": {
      name: "Arc-Hand / Throat Strike",
      korean: "Bandalson Taerigi / Kaljaebi (반달손 때리기 / 칼재비)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 96, 176 (PDF pp. 98, 178)",
      tool: "Arc-hand (web between thumb and index finger, Bandalson), p. 96",
      checks: [
        "Extend the thumb wide from the closed fingers to form a firm C-shaped striking web.",
        "Drive directly into the throat/trachea along a straight or slightly upward line.",
        "Keep the fingers tightly joined together so they do not snag."
      ],
      mistakes: [
        "Relaxing the thumb and index finger so the web collapses on contact."
      ]
    },
    "front-snap-kick": {
      name: "Front Snap Kick",
      korean: "Apcha Busigi / Ap-chagi (앞차부시기 / 앞차기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 261 to 263 (PDF pp. 263 to 265)",
      tool: "Ball of the foot (Apchuk)",
      checks: [
        "Chamber the knee high, snap the lower leg out sharply, and re-chamber immediately along the same path.",
        "Pull the ankle and toes back/upward so impact lands cleanly on the ball of the foot.",
        "Keep the target at or below your own solar plexus when kicking with the ball of the foot."
      ],
      mistakes: [
        "Not bending the ankle/toes back, resulting in kicking with the toes instead of the ball of the foot (p. 263).",
        "Pushing the leg straight instead of snapping, which kills smashing force and slows recovery.",
        "Locking the standing leg straight instead of keeping slight knee flex for balance."
      ]
    },
    "turning-kick": {
      name: "Roundhouse Kick (Turning Kick)",
      korean: "Dollyo Chagi (돌려차기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 268 to 273 (PDF pp. 270 to 275)",
      tool: "Ball of the foot (Apchuk) or instep (Baldeung)",
      checks: [
        "Pivot the standing foot decisively so the hips turn over into the target plane.",
        "Chamber the knee across, whip the lower leg horizontally into the target (ribs, neck, or temple), and snap it back.",
        "Keep the upper body balanced over the standing leg rather than collapsing backward."
      ],
      mistakes: [
        "Failing to pivot the standing foot, which torques the knee and traps the hip.",
        "Swinging a straight leg upward instead of chambering and snapping the knee."
      ]
    },
    "side-piercing-kick": {
      name: "Side Kick (Side Piercing Kick)",
      korean: "Yopcha Jirugi / Yeop-chagi (옆차지르기 / 옆차기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 254 to 257 (PDF pp. 256 to 259)",
      tool: "Footsword (Balkal / Balnal) or heel (Dwichuk)",
      checks: [
        "Bring the kicking foot tightly to the stationary knee joint before thrusting straight out (p. 256).",
        "Pivot the standing heel toward the target and turn the hips fully sideways so the outer foot blade drives straight in.",
        "Re-chamber cleanly back to the knee before setting the foot down."
      ],
      mistakes: [
        "Failing to bring the kicking foot to the stationary knee joint at the start of the kick (p. 256).",
        "Pointing the toes upward instead of turning the foot edge horizontal/slightly angled down.",
        "Dropping the guard or leaning the torso away before the leg extends."
      ]
    },
    "hooking-kick": {
      name: "Hook Kick (Hooking Kick)",
      korean: "Golcho Chagi / Nakka-chagi (걸쳐차기 / 낚아차기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, p. 315 (PDF p. 317)",
      tool: "Heel (Dwichuk) or sole/side of foot",
      checks: [
        "Chamber like a side kick slightly past the target, then snap the heel back across the target by flexing the hamstring.",
        "Keep the standing foot pivoted and hips sideways throughout the hook.",
        "Re-chamber cleanly so you can chain directly into a round kick or set down in balance."
      ],
      mistakes: [
        "Swinging the whole leg stiffly instead of extending past the target and whipping the heel back.",
        "Dropping the knee height halfway through the hook."
      ]
    },
    "reverse-turning-kick": {
      name: "Spin Heel Kick (Reverse Turning Kick)",
      korean: "Bandae Dollyo Chagi / Dwi-huryeo-chagi (반대 돌려차기 / 뒤후려차기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, p. 273 (PDF p. 275)",
      tool: "Back heel (Dwitchook / Dwichuk)",
      checks: [
        "Turn the head and spot the target over your spinning shoulder before the kicking leg whips around.",
        "Drive rotational speed from the pivot and hips while keeping the axis upright.",
        "Sweep the back heel cleanly across head/shoulder level and pull through into a balanced landing."
      ],
      mistakes: [
        "Spinning blind without spotting the target first.",
        "Losing rotational speed by leaning too far away from the center axis (p. 273)."
      ]
    },
    "crescent-kick": {
      name: "Crescent Kick (Inside-Out / Outside-In)",
      korean: "Bandal Chagi / An-chagi / Bakkat-chagi (반달차기 / 안차기 / 바깥차기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 312 to 313 (PDF pp. 314 to 315)",
      tool: "Inner foot edge / sole (outside-in) or outer foot edge (inside-out)",
      checks: [
        "Swing the foot along a high vertical-to-horizontal arc across the centerline to deflect an attack or strike.",
        "Keep the kicking foot ready to drop into an immediate counter-attack (p. 312).",
        "Maintain upright posture and slight knee flex in the supporting leg."
      ],
      mistakes: [
        "Bending forward at the waist to reach higher instead of lifting from the hip.",
        "Letting the kicking leg drift off-balance after clearing the arc."
      ]
    },
    "downward-kick": {
      name: "Axe Kick (Downward Kick)",
      korean: "Naeryo Chagi (내려차기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, p. 271 (PDF p. 273)",
      tool: "Heel (Dwichuk) or sole (Balbadak)",
      checks: [
        "Lift the leg high past the target height, then chop straight downward with the heel onto the clavicle or face.",
        "Pull the heel down explosively using the hamstrings and glutes rather than letting gravity do the work.",
        "Keep the standing knee slightly flexed and guard up."
      ],
      mistakes: [
        "Dropping the leg passively instead of accelerating downward.",
        "Over-leaning backward and losing balance on the standing foot."
      ]
    },
    "back-piercing-kick": {
      name: "Back Kick (Back Piercing Kick)",
      korean: "Dwitcha Jirugi / Dwi-chagi (뒤차지르기 / 뒤차기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, p. 258 (PDF p. 260)",
      tool: "Heel / Footsword (Dwichuk / Balkal)",
      checks: [
        "Look over the kicking-side shoulder to spot the target before extending.",
        "Drive the knee close past the standing leg and thrust straight rearward (not swinging out to the side).",
        "Keep the ankle angled and toes pointed slightly down/inward at impact (p. 258)."
      ],
      mistakes: [
        "Opening the hip sideways so the kick turns into a sloppy side kick.",
        "Kicking backward without looking at the target first."
      ]
    },
    "flying-kick": {
      name: "Jump / Flying & Mid-Air Spin Kicks",
      korean: "Twimyo Chagi / Twio Dolmyo Chagi (뛰며차기 / 뛰어돌며차기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 286 to 297 (PDF pp. 288 to 299)",
      tool: "Ball of foot, footsword, instep, or heel (depending on kick)",
      checks: [
        "Drive the non-kicking knee upward first to generate vertical lift before snapping the kicking leg.",
        "Tuck the takeoff leg tightly under you in mid-air and execute the kick near the apex of the jump.",
        "For 360 / tornado / jump-spin kicks, spot the target through the rotation and land softly with knees bent."
      ],
      mistakes: [
        "Leaping forward low instead of gaining height by tucking the non-kicking leg.",
        "Landing stiff-legged or off-axis after a mid-air spin."
      ]
    },
    "knee-strike": {
      name: "Knee Strike (Upward / Round Knee)",
      korean: "Moorup Chagi / Mureup Chigi (무릎차기 / 무릎치기)",
      encyclopedia: "General Choi, 1999 Condensed Encyclopedia, pp. 101, 265, 270 (PDF pp. 103, 267, 272)",
      tool: "Knee (Moorup), p. 101",
      checks: [
        "Fold the heel tightly toward the hamstring so the point of the knee leads the strike.",
        "Drive the hips forward into the target (stomach, ribs, or groin) while pulling the opponent's head/shoulders into the knee.",
        "Stay balanced on the ball of the supporting foot."
      ],
      mistakes: [
        "Lifting the knee straight up without driving the hips forward.",
        "Leaving the lower leg loose and dangling instead of tucked tight."
      ]
    }
  };

  // Ordered longest/most-specific phrases first so compound techniques match cleanly
  var PATTERNS = [
    ["low outer forearm block", "low-outer-forearm-block"],
    ["high outer forearm rising block", "rising-block"],
    ["twin knife[- ]hand guarding block", "knifehand-guarding-block"],
    ["knife[- ]hand guarding block", "knifehand-guarding-block"],
    ["forearm guarding block", "forearm-guarding-block"],
    ["twin knife[- ]hand block", "twin-knifehand-block"],
    ["twin low knife[- ]hand block", "knifehand-low-block"],
    ["low knife[- ]hand sudo block", "knifehand-low-block"],
    ["low knife[- ]hand block", "knifehand-low-block"],
    ["twin forearm block", "twin-forearm-block"],
    ["double forearm block", "double-forearm-block"],
    ["augmented block", "double-forearm-block"],
    ["reverse knife[- ]hand block", "reverse-knifehand-block"],
    ["reverse knife[- ]hand strike", "reverse-knifehand-strike"],
    ["twin inverted knife[- ]hand strike", "reverse-knifehand-strike"],
    ["inverted knife[- ]hand strike", "reverse-knifehand-strike"],
    ["knife[- ]hand strike", "knifehand-strike"],
    ["ridge[- ]?hand(?: strike)?", "reverse-knifehand-strike"],
    ["outer forearm block", "outer-forearm-block"],
    ["inner forearm block", "inner-forearm-block"],
    ["downward x-block", "x-block"],
    ["low x-block", "x-block"],
    ["high (?:open-hand )?x-block", "x-block"],
    ["x-fist(?: rising| low| checking)? block", "x-block"],
    ["x-knife[- ]hand(?: checking)? block", "x-block"],
    ["x-block", "x-block"],
    ["pressing palm blocks?", "pressing-block"],
    ["pressing block", "pressing-block"],
    ["wedging block", "wedging-block"],
    ["circular block", "circular-block"],
    ["circle block", "circular-block"],
    ["push(?:ing)? block", "pushing-block"],
    ["rising block", "rising-block"],
    ["down block", "low-outer-forearm-block"],
    ["low block", "low-outer-forearm-block"],
    ["twin upset punch", "upset-punch"],
    ["upset punch", "upset-punch"],
    ["double punch", "forefist-punch"],
    ["reverse punch", "forefist-punch"],
    ["obverse forefist punch", "forefist-punch"],
    ["middle forefist punch", "forefist-punch"],
    ["high forefist punch", "forefist-punch"],
    ["spear[- ]finger(?: thrust)?", "spear-finger"],
    ["straight fingertip thrust", "spear-finger"],
    ["jump spin back[- ]?fist", "backfist-strike"],
    ["spin back[- ]?fist", "backfist-strike"],
    ["back[- ]?fist(?: strike)?", "backfist-strike"],
    ["rising palm heel strike", "palm-heel-strike"],
    ["double palm(?: heel)? strike", "palm-heel-strike"],
    ["palm[- ]heel strike", "palm-heel-strike"],
    ["throat strike", "arc-hand-strike"],
    ["arc[- ]hand strike", "arc-hand-strike"],
    ["elbow strike", "elbow-strike"],
    ["jump 360 side kick", "flying-kick"],
    ["360 jump side kick", "flying-kick"],
    ["360 jump crescent kick", "flying-kick"],
    ["360(?:-degree| degree)? side kick", "flying-kick"],
    ["jump spin crescent kick", "flying-kick"],
    ["jump spin side kick", "flying-kick"],
    ["jump spin hook kick", "flying-kick"],
    ["jump spin heel kick", "flying-kick"],
    ["jump front kick", "flying-kick"],
    ["jump side[- ]?kick", "flying-kick"],
    ["jump roundhouse kick", "flying-kick"],
    ["jump up round kick", "flying-kick"],
    ["jump up hook kick", "flying-kick"],
    ["jump round", "flying-kick"],
    ["jump hook", "flying-kick"],
    ["jump scissors kick", "flying-kick"],
    ["tornado kick", "flying-kick"],
    ["front snap kick", "front-snap-kick"],
    ["front kick", "front-snap-kick"],
    ["roundhouse kick", "turning-kick"],
    ["turning kick", "turning-kick"],
    ["round kick", "turning-kick"],
    ["side piercing kick", "side-piercing-kick"],
    ["side kick", "side-piercing-kick"],
    ["spin heel kick", "reverse-turning-kick"],
    ["spin hook kick", "reverse-turning-kick"],
    ["reverse turning kick", "reverse-turning-kick"],
    ["hook(?:ing)? kick", "hooking-kick"],
    ["(?:inside-out |outside-in )?crescent kick", "crescent-kick"],
    ["inside-out crescent", "crescent-kick"],
    ["outside-in crescent", "crescent-kick"],
    ["axe kick", "downward-kick"],
    ["downward kick", "downward-kick"],
    ["back piercing kick", "back-piercing-kick"],
    ["back kick", "back-piercing-kick"],
    ["knee strike", "knee-strike"],
    ["round knee", "knee-strike"]
  ];

  var COMBINED_REGEX = new RegExp(
    "\\b(" + PATTERNS.map(function (p) { return p[0]; }).join("|") + ")\\b",
    "gi"
  );

  function resolveRefId(matchedText) {
    for (var i = 0; i < PATTERNS.length; i++) {
      var r = new RegExp("^" + PATTERNS[i][0] + "$", "i");
      if (r.test(matchedText)) return PATTERNS[i][1];
    }
    return null;
  }

  function injectStyles() {
    if (document.getElementById("tech-ref-styles")) return;
    var style = document.createElement("style");
    style.id = "tech-ref-styles";
    style.textContent = [
      ".tech-ref-link {",
      "  appearance: none;",
      "  display: inline;",
      "  background: transparent;",
      "  border: none;",
      "  border-bottom: 1.5px dotted rgba(2, 132, 199, 0.58);",
      "  border-radius: 2px;",
      "  padding: 0 1px;",
      "  margin: 0;",
      "  font: inherit;",
      "  color: inherit;",
      "  text-align: left;",
      "  cursor: pointer;",
      "  transition: background-color 0.14s ease, color 0.14s ease, border-color 0.14s ease;",
      "}",
      ".tech-ref-link:hover, .tech-ref-link:focus-visible {",
      "  background-color: var(--accent-soft, #e0f2fe);",
      "  color: var(--accent, #0284c7);",
      "  border-bottom-color: var(--accent, #0284c7);",
      "  outline: none;",
      "}",
      "[data-theme='dark'] .tech-ref-link {",
      "  border-bottom-color: rgba(56, 189, 248, 0.55);",
      "}",
      ".tech-ref-hint {",
      "  font-size: 11.5px;",
      "  color: var(--text-muted, #64748b);",
      "}",
      ".tech-ref-backdrop {",
      "  position: fixed;",
      "  inset: 0;",
      "  background: rgba(15, 23, 42, 0.56);",
      "  backdrop-filter: blur(3px);",
      "  display: none;",
      "  align-items: center;",
      "  justify-content: center;",
      "  padding: 16px;",
      "  z-index: 9999;",
      "}",
      ".tech-ref-backdrop.open {",
      "  display: flex;",
      "}",
      ".tech-ref-modal {",
      "  width: 100%;",
      "  max-width: 520px;",
      "  max-height: 86vh;",
      "  overflow-y: auto;",
      "  background-color: var(--card-bg, #ffffff);",
      "  color: var(--text, #0f172a);",
      "  border: 1px solid var(--border, #e2e8f0);",
      "  border-radius: 14px;",
      "  box-shadow: 0 20px 50px -12px rgba(15, 23, 42, 0.45);",
      "  padding: 18px 20px;",
      "}",
      ".tech-ref-modal-head {",
      "  display: flex;",
      "  justify-content: space-between;",
      "  align-items: flex-start;",
      "  gap: 12px;",
      "  padding-bottom: 10px;",
      "  border-bottom: 1px solid var(--border, #e2e8f0);",
      "  margin-bottom: 12px;",
      "}",
      ".tech-ref-modal-title {",
      "  font-family: 'Plus Jakarta Sans', 'Inter', sans-serif;",
      "  font-size: 17px;",
      "  font-weight: 800;",
      "  color: var(--text, #0f172a);",
      "  margin: 0 0 3px 0;",
      "}",
      ".tech-ref-modal-korean {",
      "  font-size: 12px;",
      "  font-weight: 600;",
      "  color: var(--accent, #0284c7);",
      "}",
      ".tech-ref-close {",
      "  appearance: none;",
      "  background: var(--sub-bg, #f8fafc);",
      "  border: 1px solid var(--border, #e2e8f0);",
      "  color: var(--text-muted, #64748b);",
      "  border-radius: 8px;",
      "  width: 32px;",
      "  height: 32px;",
      "  font-size: 18px;",
      "  line-height: 1;",
      "  cursor: pointer;",
      "  flex-shrink: 0;",
      "}",
      ".tech-ref-close:hover {",
      "  color: var(--text, #0f172a);",
      "  border-color: var(--accent, #0284c7);",
      "}",
      ".tech-ref-cite {",
      "  background-color: var(--sub-bg, #f8fafc);",
      "  border: 1px solid var(--border, #e2e8f0);",
      "  border-left: 3px solid var(--accent, #0284c7);",
      "  border-radius: 8px;",
      "  padding: 9px 11px;",
      "  font-size: 12px;",
      "  color: var(--text-body, #334155);",
      "  margin-bottom: 12px;",
      "}",
      ".tech-ref-cite strong {",
      "  color: var(--text, #0f172a);",
      "}",
      ".tech-ref-section-label {",
      "  font-size: 11px;",
      "  font-weight: 800;",
      "  text-transform: uppercase;",
      "  letter-spacing: 0.5px;",
      "  color: var(--text-muted, #64748b);",
      "  margin: 10px 0 6px 0;",
      "}",
      ".tech-ref-list {",
      "  margin: 0 0 12px 18px;",
      "  font-size: 13px;",
      "  color: var(--text-body, #334155);",
      "  line-height: 1.5;",
      "}",
      ".tech-ref-list li {",
      "  margin-bottom: 5px;",
      "}",
      ".tech-ref-mistakes {",
      "  background-color: rgba(245, 158, 11, 0.08);",
      "  border: 1px solid rgba(245, 158, 11, 0.3);",
      "  border-left: 3px solid #f59e0b;",
      "  border-radius: 8px;",
      "  padding: 10px 12px;",
      "}",
      ".tech-ref-mistakes .tech-ref-section-label {",
      "  color: #b45309;",
      "  margin-top: 0;",
      "}",
      "[data-theme='dark'] .tech-ref-mistakes .tech-ref-section-label {",
      "  color: #fcd34d;",
      "}",
      ".tech-ref-mistakes .tech-ref-list {",
      "  margin-bottom: 0;",
      "}",
      "@media (max-width: 639px) {",
      "  .tech-ref-backdrop { align-items: flex-end; padding: 0; }",
      "  .tech-ref-modal { border-radius: 16px 16px 0 0; max-width: 100%; padding: 18px 16px 24px; }",
      "}",
      "@media print {",
      "  .tech-ref-link { border-bottom: none !important; }",
      "  .tech-ref-backdrop, .tech-ref-hint { display: none !important; }",
      "}"
    ].join("\n");
    document.head.appendChild(style);
  }

  var backdrop = null;
  var lastTrigger = null;

  function ensureModal() {
    if (backdrop) return backdrop;
    backdrop = document.createElement("div");
    backdrop.className = "tech-ref-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "techRefModalTitle");
    backdrop.innerHTML = [
      '<div class="tech-ref-modal">',
      '  <div class="tech-ref-modal-head">',
      '    <div>',
      '      <h3 class="tech-ref-modal-title" id="techRefModalTitle"></h3>',
      '      <div class="tech-ref-modal-korean" id="techRefModalKorean"></div>',
      '    </div>',
      '    <button type="button" class="tech-ref-close" id="techRefCloseBtn" aria-label="Close reference">&times;</button>',
      '  </div>',
      '  <div class="tech-ref-cite" id="techRefCite"></div>',
      '  <div class="tech-ref-section-label">Key Mechanics</div>',
      '  <ul class="tech-ref-list" id="techRefChecks"></ul>',
      '  <div class="tech-ref-mistakes">',
      '    <div class="tech-ref-section-label">Common Mistakes (Encyclopedia "Incorrect" Notes)</div>',
      '    <ul class="tech-ref-list" id="techRefMistakes"></ul>',
      '  </div>',
      '</div>'
    ].join("");
    document.body.appendChild(backdrop);

    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeModal();
    });
    document.getElementById("techRefCloseBtn").addEventListener("click", closeModal);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && backdrop.classList.contains("open")) {
        closeModal();
      }
    });
    return backdrop;
  }

  function openModal(refId, triggerEl) {
    var data = TECHNIQUE_REFS[refId];
    if (!data) return;
    lastTrigger = triggerEl || null;
    ensureModal();

    document.getElementById("techRefModalTitle").textContent = data.name;
    document.getElementById("techRefModalKorean").textContent = data.korean;
    document.getElementById("techRefCite").innerHTML =
      "<strong>Reference:</strong> " + data.encyclopedia +
      "<br><strong>Tool:</strong> " + data.tool;

    var checksEl = document.getElementById("techRefChecks");
    checksEl.innerHTML = "";
    data.checks.forEach(function (c) {
      var li = document.createElement("li");
      li.textContent = c;
      checksEl.appendChild(li);
    });

    var mistakesEl = document.getElementById("techRefMistakes");
    mistakesEl.innerHTML = "";
    data.mistakes.forEach(function (m) {
      var li = document.createElement("li");
      li.textContent = m;
      mistakesEl.appendChild(li);
    });

    backdrop.classList.add("open");
    document.getElementById("techRefCloseBtn").focus();
  }

  function closeModal() {
    if (!backdrop) return;
    backdrop.classList.remove("open");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  function shouldSkipNode(node) {
    var el = node.parentElement;
    if (!el) return true;
    if (el.closest("a, button, code, script, style, .k-term, .recall-pill, .badge-kihap, .step-coach-notes")) {
      return true;
    }
    // Keep bold prompt labels like "Against Front Kick:" unlinked so Recall Mode prompts stay clean
    if (el.tagName === "STRONG" && el.closest(".topic-list, .routine-list, .step-list") && /:\s*$/.test(el.textContent)) {
      return true;
    }
    return false;
  }

  function linkTextNode(textNode) {
    var text = textNode.nodeValue;
    if (!text || !text.trim()) return 0;

    COMBINED_REGEX.lastIndex = 0;
    var match;
    var lastIdx = 0;
    var frag = null;
    var count = 0;

    while ((match = COMBINED_REGEX.exec(text)) !== null) {
      var refId = resolveRefId(match[0]);
      if (!refId || !TECHNIQUE_REFS[refId]) continue;

      if (!frag) frag = document.createDocumentFragment();
      if (match.index > lastIdx) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
      }
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tech-ref-link";
      btn.setAttribute("data-tech-ref", refId);
      btn.setAttribute("title", "Tap for Encyclopedia reference & mechanics");
      btn.textContent = match[0];
      frag.appendChild(btn);

      lastIdx = match.index + match[0].length;
      count++;
    }

    if (frag) {
      if (lastIdx < text.length) {
        frag.appendChild(document.createTextNode(text.slice(lastIdx)));
      }
      textNode.parentNode.replaceChild(frag, textNode);
    }
    return count;
  }

  function autoLinkContainer(container) {
    var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [];
    var n;
    while ((n = walker.nextNode())) {
      if (!shouldSkipNode(n)) nodes.push(n);
    }
    var total = 0;
    nodes.forEach(function (node) {
      total += linkTextNode(node);
    });
    return total;
  }

  function init() {
    injectStyles();

    var targets = document.querySelectorAll(
      ".topic-list > li, .belt-box li, .routine-list li, .step-list li, .movement-table tbody td:nth-child(5)"
    );
    var linkedCount = 0;
    targets.forEach(function (el) {
      linkedCount += autoLinkContainer(el);
    });

    if (linkedCount > 0) {
      var statusBar = document.querySelector(".study-status");
      if (statusBar && !statusBar.querySelector(".tech-ref-hint")) {
        var hint = document.createElement("span");
        hint.className = "tech-ref-hint";
        hint.textContent = "Tap any dotted-underlined technique for Encyclopedia page & mechanics";
        statusBar.appendChild(hint);
      }
    }

    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-tech-ref]");
      if (!btn) return;
      // In Recall Mode on index.html, if the parent item is still blurred, let the first tap reveal it
      if (document.body.classList.contains("recall-mode")) {
        var li = btn.closest(".topic-list > li");
        if (li && !li.classList.contains("revealed")) {
          li.classList.add("revealed");
          return;
        }
      }
      e.preventDefault();
      e.stopPropagation();
      openModal(btn.getAttribute("data-tech-ref"), btn);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
