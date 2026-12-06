#!/usr/bin/env python3
"""Build game/src/words.js: a compact English lexicon for LEXICON REEF.

The base lists below are common everyday words (plus a generous helping of
sea and reef vocabulary, since players will reach for those first). Regular
morphology expands them: noun plurals, verb -s/-ed/-ing/-er/-able forms, and
adjective comparatives, -ly adverbs and -ness nouns. Everything is filtered
to 3-8 lowercase letters and packed into space-joined string chunks so the
shipped file stays small.
"""

NOUNS = """
time year way day thing life world school state family student group country
problem hand part place case week company system program question work night
point home water room mother area money story fact month right study book eye
job word issue side kind head house service friend father power hour game
line member law car city name team minute idea body parent face level office
door health person art war history party result change morning reason girl
boy moment air teacher force garden forest river lake pond stream mountain
valley desert field farm town village road bridge tower castle market shop
store bank hotel park museum library kitchen window table chair lamp clock
phone camera picture music song dance movie letter paper pencil school desk
class lesson test exam grade science math english language history geography
animal dog cat bird fish horse cow pig sheep goat chicken duck mouse rabbit
bear wolf fox deer monkey elephant lion tiger snake frog turtle whale shark
tree leaf flower grass plant seed root branch stone rock sand soil beach
shore coast island ocean sea wave tide reef coral pearl shell clam crab
squid octopus lagoon harbor anchor sail boat ship dock pier cliff cave bay
gull seal otter kelp foam surf drift current breeze storm rain cloud snow
wind fire earth sun moon star sky light dark shadow color sound voice noise
song music drum guitar piano violin trumpet flute bell whistle horn
food bread rice cake cheese milk egg apple banana orange grape lemon peach
pear melon berry cherry plum mango carrot potato tomato onion pepper salt
sugar honey coffee tea juice soup salad pizza pasta sandwich cookie candy
breakfast lunch dinner kitchen plate cup bowl spoon fork knife bottle glass
box bag basket bucket towel soap brush mirror comb tooth hair face nose ear
mouth neck arm leg foot toe finger knee shoulder chest heart blood bone skin
shirt dress coat hat shoe sock glove scarf pocket button zipper bag purse
key lock door bell stair floor roof wall room hall porch yard fence gate
path street corner square plaza station airport train bus taxi bicycle truck
wheel engine driver pilot sailor captain guard soldier farmer doctor nurse
artist singer writer actor dancer baker cook driver teacher student baby
child adult man woman lady gentleman king queen prince soldier pirate wizard
witch dragon knight castle sword shield crown jewel gold silver diamond
ruby emerald crystal treasure map compass lantern candle torch flame smoke
ash dust mud clay wood metal iron steel copper bronze glass plastic rubber
cotton wool silk leather feather fur horn tooth claw tail wing fin scale
nest egg hive web hole den burrow cave tunnel bridge dam lighthouse beacon
signal flag banner sign poster ticket coin bill card stamp envelope package
gift prize medal trophy ribbon badge star heart circle square triangle line
dot spot stripe pattern picture photo painting drawing sketch statue fountain
clock watch calendar diary journal notebook magazine newspaper story poem
novel chapter page sentence word letter alphabet number zero one two three
four five six seven eight nine ten hundred thousand million dozen pair half
quarter piece slice chunk drop splash puddle stream river waterfall rainbow
thunder lightning earthquake volcano glacier iceberg desert oasis jungle
meadow prairie canyon glacier tundra swamp marsh reef atoll channel strait
harbor port marina lighthouse buoy rope net hook bait lure rod reel bucket
tidepool starfish seahorse anemone plankton jellyfish dolphin penguin walrus
lobster shrimp oyster mussel scallop urchin sponge barnacle hermit pelican
albatross puffin heron egret osprey falcon eagle owl hawk crow sparrow robin
finch lark wren swift swallow crane stork ibis flamingo peacock turkey goose
swan pigeon dove cuckoo nightingale lark thrush warbler bunting
""".split()

NOUNS += """
idea thought mind memory dream hope fear joy anger love hate peace war truth
lie secret promise choice chance luck fate fortune glory honor shame pride
courage patience kindness wisdom folly humor laughter tear smile frown sigh
breath heartbeat pulse fever cough sneeze hiccup yawn snore dream nightmare
morning noon evening night midnight dawn dusk twilight sunrise sunset season
spring summer autumn winter january february march april may june july august
monday tuesday wednesday thursday friday saturday sunday weekend holiday
birthday wedding funeral festival parade concert theater circus carnival fair
market bazaar auction shop bakery butcher pharmacy hospital clinic pharmacy
prison palace temple church mosque chapel shrine monastery abbey cathedral
castle fortress palace cottage cabin hut tent igloo villa mansion apartment
cottage barn stable shed garage attic cellar basement balcony terrace patio
garden orchard vineyard meadow pasture ranch corral stable kennel aquarium
zoo museum gallery library archive theater cinema studio workshop factory
office court parliament senate council committee board union league club team
crew band choir orchestra audience crowd parade procession funeral wedding
picnic barbecue campfire bonfire fireworks lantern festival carnival circus
journey voyage trip tour adventure expedition quest pilgrimage safari cruise
flight voyage crossing passage arrival departure return escape rescue chase
race contest match game tournament league championship trophy medal record
score goal point prize victory defeat draw tie foul penalty referee coach
player captain champion athlete runner swimmer diver surfer sailor climber
hunter fisher farmer gardener baker butcher tailor carpenter plumber mason
painter sculptor poet author editor printer binder bookseller librarian
scholar student pupil teacher professor principal janitor nurse surgeon
dentist pharmacist chemist physicist biologist geologist astronomer engineer
architect inventor explorer pioneer settler immigrant refugee citizen mayor
senator governor president minister judge lawyer witness jury defendant
prisoner guard officer captain general admiral sergeant corporal private
sailor marine pilot astronaut cosmonaut scientist technician mechanic
electrician plumber welder blacksmith goldsmith silversmith jeweler potter
weaver spinner dyer tanner cobbler miller brewer vintner distiller grocer
merchant trader vendor peddler auctioneer banker broker insurer landlord
tenant farmer shepherd goatherd cowherd swineherd beekeeper fisherman
hunter trapper prospector miner quarryman lumberjack logger sawyer miller
""".split()

VERBS = """
be have do say get make go know take see come think look want give use find
tell work call try ask need feel become leave put mean keep let begin seem
help talk turn start show hear play run move live bring happen write sit
stand lose pay meet include continue set learn change lead understand watch
follow stop create speak read allow add spend grow open walk win teach offer
remember consider appear buy wait serve die send expect build stay fall cut
reach kill remain suggest raise pass sell require report decide pull return
explain hope carry break receive agree support hit produce eat cover catch
draw choose cause point listen realize place close involve seek throw fit
fix force swim sing dance jump climb dive float sink drift sail row paddle
fish hunt camp hike ride drive fly travel visit explore discover invent
build paint draw write read sing play cook bake wash clean sweep mop dust
polish mend sew knit weave spin dye carve sculpt model shape mold cast forge
hammer nail screw drill saw sand glue tie wrap pack unpack load unload lift
push pull drag carry haul tow shove nudge squeeze stretch bend twist fold
roll spin twirl shake wave nod bow kneel crouch crawl creep sneak tiptoe
march parade stroll wander roam ramble trek voyage sail cruise anchor dock
moor launch embark disembark row paddle steer navigate chart plot map survey
measure weigh count calculate add subtract multiply divide estimate guess
predict forecast warn advise caution remind persuade convince encourage
discourage praise blame scold forgive apologize thank greet welcome farewell
invite host entertain amuse delight surprise astonish amaze puzzle confuse
clarify explain describe narrate recount report announce declare proclaim
whisper shout scream yell murmur mutter mumble stammer stutter chant hum
whistle giggle chuckle laugh grin smile frown scowl glare stare gaze glance
peek peer squint blink wink nod shrug sigh yawn cough sneeze hiccup snore
breathe inhale exhale pant gasp wheeze sniff smell taste savor chew swallow
sip gulp munch crunch nibble lick bite gnaw devour feast dine snack picnic
""".split()

VERBS += """
grow plant sow reap harvest plow till water weed prune graft mulch compost
breed hatch raise feed milk shear fleece groom saddle harness hitch yoke
brand tag mark stamp label sign seal lock unlock bolt latch chain leash
collar muzzle bridle rein spur whip crop lash flog beat strike hit punch
kick slap pinch scratch bite sting prick pierce stab slash chop hack saw
grind crush mash pound knead roll flatten shape mold bake roast fry boil
steam grill toast melt freeze chill thaw warm heat cool dry soak rinse
scrub scour rinse wring hang fold iron press starch bleach dye tint stain
varnish polish wax oil grease lubricate sharpen hone whet strop file rasp
sand plane chisel gouge bore ream tap thread rivet weld solder braze forge
cast mold stamp emboss engrave etch carve whittle hew split cleave rive
shave trim clip shear snip prune lop top poll coppice pollard graft bud
layer strike root sprout germinate bloom blossom flower fruit ripen wither
wilt fade droop sag bend bow nod sway rock roll pitch yaw surge swell ebb
flow stream gush spurt trickle drip leak ooze seep soak saturate drench
sprinkle spray splash sprinkle shower drizzle rain snow hail sleet frost
freeze thaw melt evaporate condense precipitate crystallize dissolve dilute
mix blend stir whisk beat fold knead whip churn curdle ferment brew distill
steep infuse decoct simmer stew braise poach scald blanch parboil toast
grill broil roast bake fry saute sear char blacken brown caramelize glaze
frost ice decorate garnish season spice salt pepper sweeten sour bitter
pickle cure smoke dry salt brine marinate stuff truss baste skewer spit
carve slice dice mince chop shred grate peel pare core seed hull shell husk
thresh winnow mill grind sift sieve strain filter press squeeze wring drain
pour decant bottle cork seal label crate pack ship haul freight cart wagon
sledge sled ski skate glide slide slip skid tumble somersault flip vault
leap spring bound hop skip prance gambol frolic romp caper dance waltz tango
foxtrot jitterbug shimmy twist shake shimmy wiggle squirm writhe wriggle
wriggle squirm twist turn spin whirl twirl pirouette leap bound spring vault
dive plunge plummet drop fall descend sink submerge immerse dip duck bob
float drift waft hover soar glide sail fly flutter flit dart dash rush race
speed hurry hasten scurry scamper scramble scuttle creep crawl slither slide
glide coast drift float bob sway swing rock seesaw teeter totter wobble
plan cry study worry hurry copy dry marry bury reply supply apply deny rely
satisfy identify multiply empty pity envy fancy spy fry pry defy comply
imply occupy qualify unify verify testify terrify horrify petrify simplify
amplify notify certify classify modify ratify gratify justify rectify
""".split()

ADJECTIVES = """
good bad big small large little huge tiny enormous vast immense giant great
grand noble royal regal majestic splendid glorious radiant brilliant bright
dark dim dull pale faint vivid gaudy garish somber gloomy dreary bleak stark
bare naked plain simple fancy ornate elaborate intricate complex compound
single double triple multiple numerous countless infinite eternal endless
brief short long tall high low deep shallow steep gentle abrupt sudden gradual
swift slow rapid hasty leisurely steady constant erratic random regular
frequent rare scarce abundant plentiful sparse dense thick thin coarse fine
rough smooth sleek glossy matte silky velvety furry hairy bald shaggy bushy
curly straight wavy frizzy tangled matted knotted braided plaited twisted
coiled spiral helical annular circular oval round square triangular oblong
angular crooked straight bent curved arched vaulted domed pointed blunt sharp
keen edged serrated jagged notched grooved ridged furrowed wrinkled crinkled
creased folded pleated ruffled gathered shirred smocked embroidered beaded
sequined spangled jeweled gilded silvered bronzed coppered tinseled lacquered
polished burnished buffed waxed oiled greased soaped lathered foamy frothy
bubbly fizzy effervescent sparkling still flat stale fresh ripe rotten sour
sweet bitter salty savory spicy hot mild bland tasty delicious yummy scrumptious
luscious succulent juicy tender tough chewy crisp crunchy soggy mushy pulpy
fibrous stringy gritty sandy gravelly pebbly rocky stony boulder strewn
craggy rugged jagged serrated sawtoothed cleft fissured cracked split riven
shattered splintered fragmented broken whole intact complete entire total
partial fragmentary piecemeal incomplete unfinished imperfect flawed defective
sound sturdy solid strong weak frail fragile brittle delicate flimsy rickety
shaky wobbly tottering teetering unsteady unstable precarious perilous risky
dangerous hazardous treacherous perilous safe secure protected sheltered
guarded defended fortified walled fenced hedged moated barricaded entrenched
hidden concealed secret covert clandestine surreptitious stealthy furtive sly
cunning crafty wily guileful deceitful dishonest fraudulent corrupt venal
mercenary greedy grasping avaricious covetous envious jealous resentful bitter
spiteful malicious vindictive vengeful ruthless merciless pitiless callous
hardhearted stony flinty steely iron adamant unyielding inflexible rigid stiff
""".split()

ADJECTIVES += """
happy sad glad sorry merry jolly cheerful joyful delighted pleased content
proud humble modest shy bold brave fearless timid cowardly reckless daring
cautious wary prudent wise foolish silly stupid clever smart witty dull
boring exciting thrilling dull tedious lively vivid colorful drab plain
beautiful pretty ugly handsome plain lovely charming graceful elegant clumsy
awkward nimble agile swift sluggish lazy industrious busy idle active quiet
calm peaceful serene tranquil restless nervous anxious worried fearful scared
angry furious annoyed irritated patient impatient kind cruel gentle harsh
polite rude friendly hostile generous stingy selfish honest dishonest loyal
faithful treacherous true false real fake genuine artificial natural wild
tame domestic feral savage civilized barbaric primitive advanced modern
ancient antique old new young elderly youthful mature ripe raw fresh stale
clean dirty tidy messy neat sloppy orderly chaotic organized random systematic
random haphazard deliberate intentional accidental lucky unlucky fortunate
happy blessed cursed doomed fated destined certain unsure doubtful possible
impossible probable unlikely necessary needless useful useless helpful harmful
beneficial detrimental profitable costly cheap expensive priceless worthless
valuable precious rare common ordinary usual unusual strange familiar foreign
native local domestic imported exotic tropical arctic polar equatorial coastal
inland urban rural suburban metropolitan provincial regional national global
universal cosmic terrestrial aquatic marine submarine aerial celestial lunar
solar stellar planetary galactic orbital rotational axial central peripheral
inner outer upper lower front rear top bottom left right north south east
west central middle extreme ultimate final initial original primary secondary
tertiary quaternary main chief principal leading foremost premier supreme
sovereign royal imperial regal princely ducal baronial knightly chivalrous
gallant valiant heroic epic legendary mythical fabled storied celebrated
renowned famous infamous notorious obscure unknown anonymous nameless titled
entitled privileged underprivileged disadvantaged deprived destitute needy
poor rich wealthy affluent opulent luxurious lavish extravagant frugal thrifty
economical wasteful prodigal spendthrift miserly parsimonious stingy generous
liberal bountiful munificent charitable philanthropic humanitarian altruistic
quick ready early easy warm cool full empty heavy light soft hard sure true
free open safe wide narrow thick high low long short near late glad sorry
proud ready steady merry jolly silly funny sunny rainy windy snowy foggy
muddy dusty sandy rocky stony leafy grassy mossy thorny prickly spiky hairy
furry woolly silky velvety glossy shiny dull matte rough smooth sleek
""".split()

# Words that take no regular expansion here: irregular forms, function words,
# pronouns, and short everyday words players reach for constantly.
EXTRA = """
the and for are but not you all can had her was one our out has have been
were they them this that with from over under into upon about after before
between through during without within along across behind beyond plus except
but about above across after against along among around because before below
beside between beyond during except inside into like near off onto out over
past regarding round since through throughout toward under until upon within
without according across actually almost alone already also although always
among another answer any anyone anything around ask asked away back became
because become been before began behind being below beside best better between
beyond book both bring brought build built busy buy called came cannot care
carry case catch caught cause center certain change city class clear close
cold come common complete contain course cover cross cry cut dance dark day
decide deep develop die different discover discuss distant divide door down
draw dream dress drink drive dry during each early earth easy eat edge effect
eight either else end enemy energy enjoy enough enter entire equal especially
even evening every exactly example except excite exercise expect experience
explain express eye face fact fail fair fall family famous far farm fast father
fear feel feet fell few field fierce fight figure fill final find fine finger
finish fire first fish fit five flat floor flow fly follow food foot force
forest form found four free friend front fruit full fun game garden gas gather
general gentle get girl give glad glass go gold gone good govern grass great
green ground group grow guess guide gun hair half hand happen happy hard has
hat have he head hear heart heat heavy held hello help her here high hill him
his history hit hold hole home hope horse hot hour house how huge human hunt
hurry ice idea imagine inch include indeed indicate industry insect instrument
interest invent iron island it job join joy jump just keep key kill kind king
kitchen knew know lady lake land language large last late laugh law lay lead
leaf learn least leave led left leg length less let letter level lie life lift
light like line lion lip liquid list listen little live locate log lonely long
look lost lot loud love low machine made magnet main major make man many map
mark market master match material matter may me mean measure meat meet melody
member men metal method middle might mile milk mind mine minute miss mix modern
molecule moment money month moon more morning most mother motion mount mountain
mouth move much multiply music must my name nation natural near necessary neck
need neighbor neither never new next night no north note nothing notice noun
now number object observe occur ocean of off offer office often oh oil old on
once one only open operate opposite or organ original other our out over own
oxygen page pair paper paragraph parent park part particular party pass past
path pattern pay people perhaps period person phrase pick picture piece pitch
place plain plan plane planet play please plural poem point poor popular port
pose position possible post pound power practice prepare present press pretty
print probable problem process produce product proper property protect proud
prove pull push put quart question quick quiet quite quotient race radio rail
rain raise ran range rather reach read ready real reason receive recent record
red region remember repeat reply represent rest result rich ride right ring
rise river road rock roll room root rope rose round row rub rule run safe said
sail same sand save saw say scale school science score sea search season seat
second section seed seem segment select self sell send sense sent sentence
separate serve set settle seven several shall shape share sharp she sheet shell
shine ship shoe shop shore short should shoulder shout show side sight sign
silent silver similar simple since sing single sister sit six size skill skin
sky slave sleep slip slow small smell smile snow so soft soil soldier solution
solve some son song soon sound south space speak special speed spell spend spot
spread spring square stand star start state station stay steam steel step stick
still stone stood stop store story straight strange stream street string strong
student study subject substance success such sudden suffix sugar suggest suit
summer sun support surface surprise swim syllable symbol system table tail take
talk tall teach team tell temperature ten term test than thank that the their
them then there these they thick thin thing think third this those though
thought thousand three through throw thus tie time tiny tire to together tone
too tool top total touch toward town track trade train travel tree triangle
trip truck true try tube turn two type under unit until up upon us use usual
valley value various verb very view village visit voice vowel wait walk wall
want war warm was wash watch water wave way we wear weather week weight well
went were west wet wheel when where which while white who whole whose why wide
wife wild will win window wing winter wire wish with woman women wonder wood
word work world would write written wrong yard year yellow yes yet you young
your zero zone zoo zoom zest zinc zeal
went gone saw seen took taken gave given wrote written spoke spoken broke
broken chose chosen drove driven ate eaten fell fallen forgot forgotten froze
frozen grew grown knew known rang rung sang sung sank sunk sat sat stood
stood swam swum tore torn wore worn won won drew drawn flew flown blew blown
threw thrown shook shaken hid hidden bit bitten rode ridden rose risen woke
woken bore borne born began begun drank drunk shrank shrunk sprang sprung
stole stolen swore sworn taught taught caught caught bought bought brought
brought thought thought sought sought fought fought sold sold told told held
held kept kept slept slept swept swept wept wept meant meant sent sent spent
spent lent lent bent bent built built dealt dealt fed fed led led met met
paid paid said said laid laid made made had had did done does goes went
children men women feet teeth mice geese people oxen sheep deer fish series
species aircraft headquarters news means physics mathematics economics politics
athletics gymnastics aerobics scissors trousers pants shorts glasses binoculars
congratulations thanks goods belongings savings earnings surroundings outskirts
lexicon wordplay anagram spelling vowel syllable alphabet letter letters
vocabulary dictionary thesaurus glossary wordlist wordsmith puzzler
""".split()

VOWELS = set("aeiou")


O_ES = {"potato", "tomato", "hero", "echo", "volcano", "tornado", "embargo",
        "veto", "torpedo", "domino", "mosquito", "mango", "buffalo"}


def plural(word):
    if word in O_ES:
        return word + "es"
    if word.endswith(("s", "x", "z", "ch", "sh")):
        return word + "es"
    if word.endswith("y") and word[-2] not in VOWELS:
        return word[:-1] + "ies"
    if word.endswith(("fe",)) and word in ("life", "wife", "knife"):
        return word[:-2] + "ves"
    if word.endswith("f") and word in ("leaf", "wolf", "half", "shelf", "calf", "loaf", "thief"):
        return word[:-1] + "ves"
    return word + "s"


DOUBLE_EXCEPTIONS = {
    "begin", "forget", "admit", "permit", "occur", "prefer", "refer",
    "regret", "submit", "control", "patrol", "equip", "compel", "expel",
    "upset", "outfit", "input", "output", "program",
}


def double_final(word):
    """True when a word doubles its last consonant before a suffix.

    Only single-vowel-group CVC words double automatically (big, hot, sad);
    longer words double only when listed, since their stress usually falls
    elsewhere (open -> opening, never openning; waxed -> waxeder is wrong).
    """
    if word in DOUBLE_EXCEPTIONS:
        return True
    if len(word) < 3 or len(word) > 5:
        return False
    groups = 0
    in_vowel = False
    for ch in word:
        if ch in VOWELS and not in_vowel:
            groups += 1
        in_vowel = ch in VOWELS
    if groups != 1:
        return False
    return (
        word[-1] not in VOWELS
        and word[-1] not in "wxy"
        and word[-2] in VOWELS
        and word[-3] not in VOWELS
    )


def verb_forms(word):
    forms = {word}
    if word.endswith(("s", "x", "z", "ch", "sh")):
        forms.add(word + "es")
    elif word.endswith("y") and word[-2] not in VOWELS:
        forms.add(word[:-1] + "ies")
    else:
        forms.add(word + "s")
    stem = word
    if word.endswith("e") and not word.endswith(("ee", "ye", "oe")):
        stem = word[:-1]
    elif double_final(word):
        stem = word + word[-1]
    elif word.endswith("y") and word[-2] not in VOWELS:
        forms.add(word[:-1] + "ied")
        stem = word
    if word.endswith("e"):
        forms.add(word + "d")
    elif not (word.endswith("y") and word[-2] not in VOWELS):
        forms.add(stem + "ed")
    forms.add(stem + "ing")
    forms.add(stem + "er")
    forms.add(word + "able" if not word.endswith("e") else word[:-1] + "able")
    return forms


def adjective_forms(word):
    forms = {word}
    if word.endswith("ed"):
        # Participial adjectives (waxed, polished) take no -ly/-er/-est here.
        return forms
    if word.endswith("y") and word[-2] not in VOWELS:
        forms.add(word[:-1] + "ier")
        forms.add(word[:-1] + "iest")
        if not word.endswith("ly"):
            forms.add(word[:-1] + "ily")
        forms.add(word[:-1] + "iness")
    elif len(word) <= 6:
        stem = word + word[-1] if double_final(word) else word
        if word.endswith("e"):
            forms.add(word + "r")
            forms.add(word + "st")
        else:
            forms.add(stem + "er")
            forms.add(stem + "est")
        forms.add(word + "ally" if word.endswith("ic") else word + "ly")
        forms.add(word + "ness")
    else:
        forms.add(word + "ally" if word.endswith("ic") else word + "ly")
        forms.add(word + "ness")
    return forms


def collect():
    words = set()
    for noun in NOUNS:
        words.add(noun)
        words.add(plural(noun))
    for verb in VERBS:
        words |= verb_forms(verb)
    for adjective in ADJECTIVES:
        words |= adjective_forms(adjective)
    words |= set(EXTRA)
    clean = {w for w in words if w.isalpha() and w.islower() and 3 <= len(w) <= 8}
    return sorted(clean)


def main():
    words = collect()
    chunks = []
    line = []
    size = 0
    for word in words:
        line.append(word)
        size += len(word) + 1
        if size >= 460:
            chunks.append(" ".join(line))
            line = []
            size = 0
    if line:
        chunks.append(" ".join(line))
    out = []
    out.append("// The reef lexicon: common English words of 3-8 letters, packed")
    out.append("// space-joined for size. Built by tools/gen_words.py from a curated")
    out.append("// base list with regular morphological expansions (plurals, verb")
    out.append("// forms, comparatives), so the game can validate words offline.")
    out.append("")
    out.append("const PACKED =")
    for index, chunk in enumerate(chunks):
        tail = ";" if index == len(chunks) - 1 else " +"
        out.append(f'  "{chunk} "{tail}' if index < len(chunks) - 1 else f'  "{chunk}";')
    out.append("")
    out.append("/** Every word the reef accepts, in alphabetical order. */")
    out.append("export const WORDS = PACKED.split(\" \");")
    out.append("")
    out.append("/** Membership test for word validation. */")
    out.append("export const WORD_SET = new Set(WORDS);")
    out.append("")
    out.append("/** All prefixes of accepted words, for the keep-going hint. */")
    out.append("export const PREFIX_SET = new Set();")
    out.append("for (const word of WORDS) {")
    out.append("  for (let end = 2; end < word.length; end += 1) {")
    out.append("    PREFIX_SET.add(word.slice(0, end));")
    out.append("  }")
    out.append("}")
    out.append("")
    path = "repo/game/src/words.js"
    with open(path, "w", encoding="utf-8") as handle:
        handle.write("\n".join(out))
    print(f"{len(words)} words, {len(chunks)} chunks -> {path}")


if __name__ == "__main__":
    main()
