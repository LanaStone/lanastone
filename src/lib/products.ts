import braceletAgateBlack from "@/assets/product-bracelet-agate-black.jpg";
import braceletAgateLava from "@/assets/product-bracelet-agate-lava.jpg";
import braceletAgateLavaAmber from "@/assets/product-bracelet-agate-lava-amber.jpg";
import braceletLabradoriteHematite from "@/assets/product-bracelet-labradorite-hematite.jpg";
import braceletCitrineAgateLava from "@/assets/product-bracelet-citrine-agate-lava.jpg";
import braceletHematiteThin from "@/assets/product-bracelet-hematite-thin.jpg";
import braceletAzurmalachiteHematiteLava from "@/assets/product-bracelet-azurmalachite-hematite-lava.jpg";
import braceletSagittarius from "@/assets/product-bracelet-sagittarius.jpg";
import braceletRockCrystal from "@/assets/product-bracelet-rock-crystal.jpg";
import braceletMoonstoneAmethyst from "@/assets/product-bracelet-moonstone-amethyst.jpg";
import braceletAgateAmethystHematiteCitrine from "@/assets/product-bracelet-agate-amethyst-hematite-citrine.jpg";
import braceletAquamarineHematiteFlower from "@/assets/product-bracelet-aquamarine-hematite-flower.jpg";
import braceletCacholong from "@/assets/product-bracelet-cacholong.jpg";
import braceletAgateAquamarineSilver from "@/assets/product-bracelet-agate-aquamarine-silver.jpg";
import braceletPearlHorseSilver from "@/assets/product-bracelet-pearl-horse-silver.jpg";
import braceletMoonstoneSilver from "@/assets/product-bracelet-moonstone-silver.jpg";
import braceletMoonstoneButterfly from "@/assets/product-bracelet-moonstone-butterfly.jpg";
import braceletBlackAgateRedGlass from "@/assets/product-bracelet-black-agate-red-glass.jpg";
import braceletBlackAgateRedHeart from "@/assets/product-bracelet-black-agate-red-heart.jpg";
import braceletRockCrystalAgate from "@/assets/product-bracelet-rock-crystal-agate.jpg";
import braceletBlackAgateFacetedSilver from "@/assets/product-bracelet-black-agate-faceted-silver.jpg";
import braceletMoonstoneAmethystCharm from "@/assets/product-bracelet-moonstone-amethyst-charm.jpg";
import braceletBlackAgateGraphite from "@/assets/product-bracelet-black-agate-graphite.jpg";
import braceletGarnetSilver from "@/assets/product-bracelet-garnet-silver.jpg";
import braceletWhiteOnyxSilver from "@/assets/product-bracelet-white-onyx-silver.jpg";
import braceletHematiteBasic from "@/assets/product-bracelet-hematite-basic.jpg";
import braceletHematiteMultilayer from "@/assets/product-bracelet-hematite-multilayer.jpg";
import braceletLarvikiteSilver from "@/assets/product-bracelet-larvikite-silver.jpg";
import braceletBlackAgateCubeChain from "@/assets/product-bracelet-black-agate-cube-chain.jpg";
import braceletLavaAgateCitrine from "@/assets/product-bracelet-lava-agate-citrine.jpg";
import necklaceHematiteRhodium from "@/assets/product-necklace-hematite-rhodium-v2.jpg";
import necklaceHematiteCharms from "@/assets/product-necklace-hematite-charms-v2.jpg";
import necklacePearlHeart from "@/assets/product-necklace-pearl-heart-v2.png";
import necklacePearlFlower from "@/assets/product-necklace-pearl-flower-v2.png";
import necklacePearlHorse from "@/assets/product-necklace-pearl-horse-v2.jpg";
import necklaceMarcasiteAgateBow from "@/assets/product-necklace-marcasite-agate-bow-v2.jpg";
import charmBlackAgateBag from "@/assets/product-charm-black-agate-bag.jpg";
import charmRockCrystal from "@/assets/product-charm-rock-crystal.jpg";
import charmBlackAgateFaceted from "@/assets/product-charm-black-agate-faceted.jpg";
import charmHematiteHorse from "@/assets/product-charm-hematite-horse-v2.jpg";
import necklaceBlackAgateHeart from "@/assets/product-necklace-black-agate-heart-v2.jpg";
import setHematiteRhodium from "@/assets/product-set-hematite-rhodium-v2.jpg";
import necklaceRoseQuartzHeart from "@/assets/product-necklace-rose-quartz-heart.jpg";
import necklaceObsidianCrystal from "@/assets/product-necklace-obsidian-crystal.jpg";
import necklaceHematiteCrystalRose from "@/assets/product-necklace-hematite-crystal-rose.jpg";
import necklaceHematiteCrystalHeart from "@/assets/product-necklace-hematite-crystal-heart.jpg";
import necklaceHematiteGoldHeart from "@/assets/product-necklace-hematite-gold-heart.jpg";
import necklaceHematiteCrystalChains from "@/assets/product-necklace-hematite-crystal-chains.jpg";
import necklaceHematitePearlRose from "@/assets/product-necklace-hematite-pearl-rose.jpg";
import necklaceHematiteCrystalAgate from "@/assets/product-necklace-hematite-crystal-agate.jpg";
import necklaceHematiteCrystalAgateHeart from "@/assets/product-necklace-hematite-crystal-agate-heart.jpg";
import necklaceHematitePearlHeartNew from "@/assets/product-necklace-hematite-pearl-heart.jpg";
import braceletHematiteRoseBud from "@/assets/product-bracelet-hematite-rose-bud.png.asset.json";
import braceletHematitePearlRoseQuartz from "@/assets/product-bracelet-hematite-pearl-rose-quartz.png.asset.json";
import braceletHematiteElasticHeart from "@/assets/product-bracelet-hematite-elastic-heart.png.asset.json";
import braceletHematiteElasticGold from "@/assets/product-bracelet-hematite-elastic-gold.png.asset.json";
import braceletHematiteCrystalCzHeart from "@/assets/product-bracelet-hematite-crystal-cz-heart.png.asset.json";
import braceletHematiteRoseQuartz16 from "@/assets/product-bracelet-hematite-rose-quartz-16.png.asset.json";
import braceletAquamarineCrystal from "@/assets/product-bracelet-aquamarine-crystal.png.asset.json";
import { hostedAssetUrl } from "@/lib/asset-url";
import braceletAmethystElastic from "@/assets/product-bracelet-amethyst-elastic.jpg.asset.json";

export type ProductCategory = "bracelets" | "necklaces" | "charms";

export interface Product {
  id: string;
  category: ProductCategory;
  name: string;
  mood: string;
  materials: string;
  size: string;
  price: string;
  image: string;
  badges?: string[];
}

export const categories: { id: ProductCategory; label: string }[] = [
  { id: "bracelets", label: "Браслеты" },
  { id: "necklaces", label: "Колье и чокеры" },
  { id: "charms", label: "Обвесы и акценты" },
];

export const products: Product[] = [
  {
    id: "br-agate-black",
    category: "bracelets",
    name: "Чёрный агат · грани силы",
    mood: "Сдержанная сила в каждой грани — браслет, который приятно держать в руках",
    materials: "натуральный чёрный агат, многогранные бусины 10 мм, прочная резинка",
    size: "17 см",
    price: "1 700 ₽",
    image: braceletAgateBlack,
    badges: ["Популярное"],
  },
  {
    id: "br-hematite-rose-bud",
    category: "bracelets",
    name: "Гематит и горный хрусталь · бутон розы",
    mood: "Кристальные капли горного хрусталя и бутон розы, застывший в смоле — нежность и защита в одном браслете",
    materials: "натуральный гематит, горный хрусталь, подвеска-бутон розы в смоле, позолоченные акценты, прочная резинка",
    size: "17 см",
    price: "1 700 ₽",
    image: hostedAssetUrl(braceletHematiteRoseBud),
  },
  {
    id: "br-amethyst-elastic",
    category: "bracelets",
    name: "Аметист · браслет на резинке",
    mood: "Переливы фиолетового аметиста — выразительный акцент на запястье",
    materials: "аметист, резинка",
    size: "16 см",
    price: "1 600 ₽",
    image: hostedAssetUrl(braceletAmethystElastic),
  },
  {
    id: "br-agate-lava",
    category: "bracelets",
    name: "Агат и лава · баланс стихий",
    mood: "Гармония агата и сила вулканической лавы — между энергией и умиротворением",
    materials: "натуральный агат, вулканическая лава, бусины 8 мм",
    size: "19 см",
    price: "1 500 ₽",
    image: braceletAgateLava,
    badges: ["Мужской"],
  },
  {
    id: "br-citrine-agate-lava",
    category: "bracelets",
    name: "Цитрин, агат и лава · солнечный баланс",
    mood: "Солнечный цитрин, спокойный агат и сила вулканической лавы — три стихии в одном браслете",
    materials: "натуральный цитрин, агат, вулканическая лава, бусины 8 мм",
    size: "18 см",
    price: "1 500 ₽",
    image: braceletCitrineAgateLava,
    badges: ["Мужской", "Популярное"],
  },
  {
    id: "br-hematite-thin",
    category: "bracelets",
    name: "Гематит · стальная грация",
    mood: "Изящный браслет со стальным блеском — сдержанная элегантность с характером",
    materials: "натуральный гематит, бусины 4 мм с двумя ажурными акцентами",
    size: "15 см",
    price: "750 ₽",
    image: braceletHematiteThin,
  },
  {
    id: "br-hematite-elastic-gold",
    category: "bracelets",
    name: "Гематит · на резинке, золотой акцент",
    mood: "Стальная глубина гематита и тёплый золотистый акцент — сдержанный браслет на каждый день",
    materials: "натуральный гематит, прочная резинка, золотистая бусина-акцент",
    size: "17 см",
    price: "1 000 ₽",
    image: hostedAssetUrl(braceletHematiteElasticGold),
  },
  {
    id: "br-labradorite-hematite",
    category: "bracelets",
    name: "Лаврикит и гематит · спокойствие и защита",
    mood: "Лаврикит для душевного равновесия и гематит-защитник — стиль со смыслом",
    materials: "натуральный лаврикит, гематит, бусины 8 мм",
    size: "17 см",
    price: "1 300 ₽",
    image: braceletLabradoriteHematite,
    badges: ["Мужской"],
  },
  {
    id: "br-larvikite-silver",
    category: "bracelets",
    name: "Лаврикит и серебро · глубина северного сияния",
    mood: "Сдержанная мужская энергия и таинственные серебристо-синие переливы «камня северного сияния»",
    materials: "натуральный лаврикит, бусины 8 мм, фурнитура серебро 925 пробы",
    size: "18 см",
    price: "1 600 ₽",
    image: braceletLarvikiteSilver,
    badges: ["Мужской"],
  },
  {
    id: "br-agate-lava-amber",
    category: "bracelets",
    name: "Агат, лава и янтарь · солнце в камне",
    mood: "Янтарь как застывший солнечный свет в чёрной оправе агата и лавы",
    materials: "натуральный агат, вулканическая лава, янтарь, бусины 8 мм",
    size: "18 см",
    price: "1 700 ₽",
    image: braceletAgateLavaAmber,
    badges: ["Мужской"],
  },
  {
    id: "br-hematite-crystal-cz-heart",
    category: "bracelets",
    name: "Гематит и горный хрусталь · сердце в фианитах",
    mood: "Прозрачная чистота хрусталя, стальной гематит и сияющее сердце в фианитах — нежность с блеском",
    materials: "натуральный гематит, горный хрусталь, прочная резинка, подвеска-сердце с фианитами",
    size: "16 см",
    price: "1 100 ₽",
    image: hostedAssetUrl(braceletHematiteCrystalCzHeart),
  },
  {
    id: "br-azurmalachite-hematite-lava",
    category: "bracelets",
    name: "Азурмалахит, гематит и лава · игра текстур",
    mood: "Глубокий азурмалахит, графичный гематит и тёплая пористая лава — игра объёма и фактуры",
    materials: "натуральный азурмалахит, гематит, вулканическая лава, бусины 8 и 10 мм",
    size: "18 см",
    price: "1 600 ₽",
    image: braceletAzurmalachiteHematiteLava,
    badges: ["Мужской"],
  },
  {
    id: "br-sagittarius",
    category: "bracelets",
    name: "Стрелец · агат, аметист и аквамарин",
    mood: "Браслет для огненного Стрельца с кулоном-знаком зодиака в фианитах",
    materials: "натуральный агат, аметист, аквамарин, бусины 8 мм, кулон со знаком Стрельца и фианитами",
    size: "17 см",
    price: "1 600 ₽",
    image: braceletSagittarius,
  },
  {
    id: "br-aquamarine-crystal",
    category: "bracelets",
    name: "Аквамарин и горный хрусталь · морская свежесть",
    mood: "Прозрачная свежесть аквамарина и чистота горного хрусталя — как морской бриз на запястье",
    materials: "натуральный аквамарин, горный хрусталь, прочная резинка",
    size: "17 см",
    price: "1 800 ₽",
    image: hostedAssetUrl(braceletAquamarineCrystal),
  },
  {
    id: "br-black-agate-cube-chain",
    category: "bracelets",
    name: "Чёрный агат · кубы на родиевой цепи",
    mood: "Идеальные кубы чёрного агата на стильной цепочке с родиевым покрытием — холодный блеск и устойчивость",
    materials: "натуральный чёрный агат, кубы 8 мм, цепочка с родиевым покрытием",
    size: "18 см",
    price: "1 600 ₽",
    image: braceletBlackAgateCubeChain,
    badges: ["Популярное"],
  },
  {
    id: "br-lava-agate-citrine",
    category: "bracelets",
    name: "Лава, агат и цитрин · три стихии",
    mood: "Сила земли в лаве, защита агата и солнечный оптимизм цитрина — три энергии в одном браслете",
    materials: "натуральная вулканическая лава, агат, цитрин, бусины 8 мм",
    size: "18 см",
    price: "1 800 ₽",
    image: braceletLavaAgateCitrine,
    badges: ["Мужской"],
  },
  {
    id: "br-hematite-basic",
    category: "bracelets",
    name: "Гематит · базовый стилевой союзник",
    mood: "Прохладный металлический блеск и стальная глубина — идеальная база и абсолютный унисекс",
    materials: "натуральный гематит, бусины 6,5 мм",
    size: "17 см",
    price: "1 300 ₽",
    image: braceletHematiteBasic,
  },
  {
    id: "br-hematite-rose-quartz-16",
    category: "bracelets",
    name: "Гематит и розовый кварц · розовое дыхание",
    mood: "Нежная дымка розового кварца в холодной оправе гематита — романтичный дуэт контрастов",
    materials: "натуральный гематит, розовый кварц, застёжка с цепочкой-регулятором",
    size: "16+ см",
    price: "1 200 ₽",
    image: hostedAssetUrl(braceletHematiteRoseQuartz16),
    badges: ["Популярное"],
  },
  {
    id: "br-white-onyx-silver",
    category: "bracelets",
    name: "Белый оникс и серебро · спокойная уверенность",
    mood: "Кремовый белый оникс с лунным рисунком в холодной оправе серебра — унисекс и универсальность",
    materials: "натуральный белый оникс, бусины 8 мм, фурнитура серебро 925 пробы",
    size: "17,5 см",
    price: "1 800 ₽",
    image: braceletWhiteOnyxSilver,
    badges: ["Популярное"],
  },
  {
    id: "br-hematite-multilayer",
    category: "bracelets",
    name: "Гематит · многослойная геометрия",
    mood: "Игра форм и оттенков сталинисто-серого — сдержанная геометрия и тактильный холодный блеск",
    materials: "натуральный гематит, разноформатные бусины, застёжка-карабин",
    size: "17 см",
    price: "1 500 ₽",
    image: braceletHematiteMultilayer,
  },
  {
    id: "br-agate-amethyst-hematite-citrine",
    category: "bracelets",
    name: "Агат, аметист, гематит и цитрин · сияние звезды",
    mood: "Энергия четырёх камней и сияющая подвеска-звезда — для тех, кто любит украшения с характером и блеском",
    materials: "натуральный агат, аметист, гематит, цитрин, бусины 8 мм, подвеска-звезда",
    size: "17 см",
    price: "1 500 ₽",
    image: braceletAgateAmethystHematiteCitrine,
  },
  {
    id: "br-hematite-elastic-heart",
    category: "bracelets",
    name: "Гематит · на резинке с сердцем",
    mood: "Зеркальный блеск гематита и маленькое сердце в позолоте — простой браслет, который хочется носить не снимая",
    materials: "натуральный гематит, прочная резинка, подвеска-сердце с золотистым покрытием",
    size: "17 см",
    price: "1 000 ₽",
    image: hostedAssetUrl(braceletHematiteElasticHeart),
    badges: ["Популярное"],
  },
  {
    id: "br-aquamarine-hematite-flower",
    category: "bracelets",
    name: "Аквамарин и гематит · цветок на запястье",
    mood: "Нежный аквамарин и строгий гематит в дуэте контраста и гармонии — с сияющей застёжкой-цветком в фианитах",
    materials: "натуральный аквамарин, гематит, бусины 8 мм, застёжка-цветок с фианитами",
    size: "17 см",
    price: "1 700 ₽",
    image: braceletAquamarineHematiteFlower,
  },
  {
    id: "br-cacholong",
    category: "bracelets",
    name: "Опал-кахолонг · чистота в каждой бусине",
    mood: "Молочно-белое сияние кахолонга — простота как высшая форма изящества",
    materials: "натуральный опал-кахолонг, бусины 8 и 9,5 мм",
    size: "18 см",
    price: "2 200 ₽",
    image: braceletCacholong,
  },
  {
    id: "br-agate-aquamarine-silver",
    category: "bracelets",
    name: "Агат и аквамарин · невероятная гармония",
    mood: "Прохладный аквамарин и мудрый серый агат в достойной оправе серебра 925 пробы",
    materials: "натуральный агат, аквамарин, бусины 8 мм, фурнитура серебро 925 пробы",
    size: "17 см",
    price: "1 800 ₽",
    image: braceletAgateAquamarineSilver,
  },
  {
    id: "br-pearl-horse-silver",
    category: "bracelets",
    name: "Жемчуг и серебро · подвеска-лошадка",
    mood: "Натуральный жемчуг с тёплым переливом и серебряная подвеска-лошадка — идеальный подарок",
    materials: "натуральный жемчуг, фурнитура и подвеска-лошадка из серебра 925 пробы",
    size: "16+ см",
    price: "3 200 ₽",
    image: braceletPearlHorseSilver,
    badges: ["Популярное"],
  },
  {
    id: "br-hematite-pearl-rose-quartz",
    category: "bracelets",
    name: "Гематит, жемчуг и розовый кварц",
    mood: "Тёплый жемчуг, нежный розовый кварц и стальной гематит — мягкая женственность с характером",
    materials: "натуральный гематит, натуральный жемчуг, розовый кварц, золотистый акцент, прочная резинка",
    size: "17 см",
    price: "1 700 ₽",
    image: hostedAssetUrl(braceletHematitePearlRoseQuartz),
  },
  {
    id: "br-moonstone-silver",
    category: "bracelets",
    name: "Лунный камень и серебро · лунная магия",
    mood: "Прохладное сияние натурального лунного камня в обрамлении серебра — сдержанно и женственно",
    materials: "натуральный лунный камень, фурнитура серебро 925 пробы",
    size: "17+ см",
    price: "3 600 ₽",
    image: braceletMoonstoneSilver,
  },
  {
    id: "br-moonstone-butterfly",
    category: "bracelets",
    name: "Лунный камень · бабочка-трансформация",
    mood: "Тихая магия лунного камня и серебряная бабочка — символ трансформации и нежной красоты",
    materials: "натуральный лунный камень, серебряная подвеска-бабочка, фурнитура серебро 925 пробы",
    size: "17+ см",
    price: "3 600 ₽",
    image: braceletMoonstoneButterfly,
  },
  {
    id: "br-black-agate-red-glass",
    category: "bracelets",
    name: "Чёрный агат · красные акценты",
    mood: "Матовый чёрный агат с сочными вставками из красного стекла — графичный контраст и характер",
    materials: "натуральный матовый чёрный агат, вставки из красного стекла, бусины 8 мм",
    size: "17 см",
    price: "1 500 ₽",
    image: braceletBlackAgateRedGlass,
  },
  {
    id: "br-black-agate-red-heart",
    category: "bracelets",
    name: "Чёрный агат · красное сердце",
    mood: "Матовый чёрный агат и глубокое бордовое стеклянное сердце — страсть и энергия в нужном русле",
    materials: "натуральный матовый чёрный агат, стеклянная подвеска-сердце, бусины 8 мм",
    size: "17 см",
    price: "1 500 ₽",
    image: braceletBlackAgateRedHeart,
  },
  {
    id: "br-rock-crystal-agate",
    category: "bracelets",
    name: "Горный хрусталь и агат · идеальный спутник",
    mood: "Чистота горного хрусталя и гармония натурального агата — классика на каждый день",
    materials: "натуральный горный хрусталь, агат, гранёные бусины 8 мм",
    size: "17 см",
    price: "1 700 ₽",
    image: braceletRockCrystalAgate,
    badges: ["Популярное"],
  },
  {
    id: "br-black-agate-faceted-silver",
    category: "bracelets",
    name: "Чёрный агат · многогранное сияние",
    mood: "Прохладные многогранные бусины ловят свет — успокаивающий акцент с серебром 925",
    materials: "натуральный чёрный агат, многогранные бусины 4 мм, фурнитура серебро 925 пробы",
    size: "16+ см",
    price: "2 800 ₽",
    image: braceletBlackAgateFacetedSilver,
  },
  {
    id: "br-moonstone-amethyst-charm",
    category: "bracelets",
    name: "Лунный камень и аметист · талисман интуиции",
    mood: "Мягкое сияние лунного камня и мудрость аметиста — благородный талисман и роскошный подарок",
    materials: "натуральный лунный камень, аметист, подвеска-бусина, фурнитура серебро 925 пробы",
    size: "17 см",
    price: "2 600 ₽",
    image: braceletMoonstoneAmethystCharm,
  },
  {
    id: "br-black-agate-graphite",
    category: "bracelets",
    name: "Чёрный агат · графитовый блеск",
    mood: "Сдержанная роскошь и игра граней — оберег уверенности и спокойствия",
    materials: "натуральный чёрный агат, многогранные бусины 5 мм",
    size: "16 см",
    price: "1 700 ₽",
    image: braceletBlackAgateGraphite,
  },
  {
    id: "br-garnet-silver",
    category: "bracelets",
    name: "Гранат и серебро · огонь внутри",
    mood: "Многогранные бусины граната сияют как маленькие рубины — страсть, энергия и вдохновение",
    materials: "натуральный гранат, многогранные бусины 4 мм, фурнитура серебро 925 пробы",
    size: "16 см",
    price: "1 700 ₽",
    image: braceletGarnetSilver,
  },
  {
    id: "br-rock-crystal",
    category: "bracelets",
    name: "Горный хрусталь · ледяная чистота",
    mood: "Прозрачный искристый браслет — словно горный ручей и кусочек зимы на запястье",
    materials: "натуральный горный хрусталь, гранёные бусины 8 мм, фурнитура серебро 925 пробы",
    size: "16 см",
    price: "2 500 ₽",
    image: braceletRockCrystal,
  },
  {
    id: "nk-rose-quartz-heart",
    category: "necklaces",
    name: "Розовый кварц · колье с сердцем",
    mood: "Розовый кварц — «камень сердца», символ любви, нежности и душевной гармонии",
    materials: "натуральный розовый кварц, цепь с родиевым покрытием, подвеска-сердце",
    size: "длина 45 см",
    price: "3 000 ₽",
    image: necklaceRoseQuartzHeart,
    badges: ["Популярное"],
  },
  {
    id: "nk-hematite-crystal-rose",
    category: "necklaces",
    name: "Гематит и горный хрусталь · колье с бутоном розы",
    mood: "Холодный блеск гематита, прозрачность хрусталя и нежный бутон розы в смоле — контраст силы и нежности",
    materials: "натуральный гематит, горный хрусталь, подвеска — бутон розы в смоле, магнитный замок",
    size: "длина по запросу",
    price: "3 000 ₽",
    image: necklaceHematiteCrystalRose,
    badges: ["На заказ"],
  },
  {
    id: "nk-hematite-crystal-heart",
    category: "necklaces",
    name: "Гематит и горный хрусталь · колье с сердцем в фианитах",
    mood: "Прозрачная чистота хрусталя, стальной гематит и сияющее сердце в фианитах — нежность с лёгкими цепочками",
    materials: "натуральный гематит, горный хрусталь, подвеска-сердце с фианитами, цепочки-подвески",
    size: "длина по запросу",
    price: "1 900 ₽",
    image: necklaceHematiteCrystalHeart,
  },
  {
    id: "nk-hematite-crystal-chains",
    category: "necklaces",
    name: "Гематит и горный хрусталь · колье с сердцем и цепочками",
    mood: "Холодный блеск гематита, прозрачные сколы хрусталя и маленькое серебряное сердце — с тонкими цепочками",
    materials: "натуральный гематит, горный хрусталь, подвеска-сердце, цепочки",
    size: "длина 45 см",
    price: "2 600 ₽",
    image: necklaceHematiteCrystalChains,
  },
  {
    id: "nk-hematite-gold-heart",
    category: "necklaces",
    name: "Гематит · колье с золотым сердцем",
    mood: "Неровный блеск гематита и тёплое золотое сердце — сдержанное колье с характером",
    materials: "натуральный гематит, подвеска-сердце и замок с золотистым покрытием",
    size: "длина по запросу",
    price: "1 600 ₽",
    image: necklaceHematiteGoldHeart,
  },
  {
    id: "nk-obsidian-rock-crystal",
    category: "necklaces",
    name: "Обсидиан и горный хрусталь · колье",
    mood: "Глубина обсидиана и кристальная чистота горного хрусталя — графичный акцент с характером",
    materials: "натуральный обсидиан, горный хрусталь, цепь с родиевым покрытием",
    size: "длина 45 см",
    price: "по запросу",
    image: necklaceObsidianCrystal,
    badges: ["На заказ"],
  },
  {
    id: "nk-hematite-rhodium",
    category: "necklaces",
    name: "Гематит и родий · стальной блеск",
    mood: "Матовая металлическая серьёзность гематита и зеркальный блеск родиевой цепи",
    materials: "натуральный гематит, цепь с родиевым покрытием",
    size: "длина 45 см",
    price: "2 500 ₽",
    image: necklaceHematiteRhodium,
    badges: ["На заказ"],
  },
  {
    id: "nk-hematite-pearl-rose",
    category: "necklaces",
    name: "Гематит, жемчуг и розовый кварц · колье с бутоном розы",
    mood: "Жемчужная нежность, розовый кварц и стальной гематит — романтика с характером",
    materials: "натуральный гематит, натуральный жемчуг, розовый кварц, подвеска — бутон розы в смоле, магнитный замок",
    size: "длина по запросу",
    price: "3 000 ₽",
    image: necklaceHematitePearlRose,
    badges: ["Популярное"],
  },
  {
    id: "nk-hematite-charms",
    category: "necklaces",
    name: "Гематит и родий · колье с подвесками",
    mood: "Матовая серьёзность гематита и родиевые цепочки-подвески — драматичный акцент с характером",
    materials: "натуральный гематит, цепь с родиевым покрытием, подвески-звёзды и луна",
    size: "длина 45 см",
    price: "2 500 ₽",
    image: necklaceHematiteCharms,
  },
  {
    id: "nk-pearl-heart",
    category: "necklaces",
    name: "Жемчуг · чокер с сердцем",
    mood: "Нежный жемчужный чокер с подвеской-сердцем — романтичный акцент на каждый день",
    materials: "натуральный жемчуг, подвеска-сердце, регулируемая цепочка",
    size: "длина 45+ см",
    price: "3 500 ₽",
    image: necklacePearlHeart,
    badges: ["На заказ"],
  },
  {
    id: "nk-hematite-crystal-agate",
    category: "necklaces",
    name: "Гематит, хрусталь и чёрный агат · колье",
    mood: "Графичное трио: стальной гематит, прозрачный хрусталь и глубокий чёрный агат",
    materials: "натуральный гематит, горный хрусталь, чёрный агат, магнитный замок",
    size: "длина по запросу",
    price: "2 500 ₽",
    image: necklaceHematiteCrystalAgate,
  },
  {
    id: "nk-hematite-crystal-agate-heart",
    category: "necklaces",
    name: "Гематит, хрусталь и чёрный агат · колье с чёрным сердцем",
    mood: "Прозрачные грани хрусталя, графичные сердца чёрного агата и холодный блеск гематита — акцент, который держит взгляд",
    materials: "натуральный гематит, горный хрусталь, чёрный агат, подвеска-сердце, магнитный замок",
    size: "длина по запросу",
    price: "2 500 ₽",
    image: necklaceHematiteCrystalAgateHeart,
  },
  {
    id: "nk-pearl-flower",
    category: "necklaces",
    name: "Жемчуг · чокер с цветком в фианитах",
    mood: "Изысканный жемчужный чокер с сияющей серединкой-цветком — утончённая женственность",
    materials: "натуральный жемчуг, центральная подвеска-цветок с фианитами, регулируемая цепочка",
    size: "длина 40+ см",
    price: "4 100 ₽",
    image: necklacePearlFlower,
    badges: ["На заказ"],
  },
  {
    id: "nk-pearl-horse",
    category: "necklaces",
    name: "Жемчуг · чокер с подвеской-лошадкой",
    mood: "Жемчужный чокер с изящной подвеской-лошадкой в позолоте",
    materials: "натуральный жемчуг, серебро 925 пробы с позолотой, подвеска-лошадка",
    size: "длина 40+ см",
    price: "4 700 ₽",
    image: necklacePearlHorse,
  },
  {
    id: "nk-hematite-pearl-heart",
    category: "necklaces",
    name: "Гематит и жемчуг · колье с сердцем",
    mood: "Классическое сочетание жемчуга и гематита с подвеской-сердцем — элегантность вне времени",
    materials: "натуральный гематит, натуральный жемчуг, подвеска-сердце",
    size: "длина по запросу",
    price: "2 700 ₽",
    image: necklaceHematitePearlHeartNew,
    badges: ["Популярное"],
  },
  {
    id: "nk-marcasite-agate-bow",
    category: "necklaces",
    name: "Марказит и агат · чокер-бантик",
    mood: "Нежный и женственный бантик из многогранных бусин — максимальное сияние и романтика",
    materials: "натуральный марказит, агат, многогранные бусины 3 мм",
    size: "длина 40+ см",
    price: "2 300 ₽",
    image: necklaceMarcasiteAgateBow,
  },
  {
    id: "ch-black-agate-bag",
    category: "charms",
    name: "Чёрный агат · обвес для сумки",
    mood: "Деталь с характером — оживит сумку, рюкзак или поясную петлю брюк",
    materials: "натуральный чёрный агат, подвеска-сумка, фурнитура латунь с родиевым покрытием",
    size: "универсальный",
    price: "2 000 ₽",
    image: charmBlackAgateBag,
  },
  {
    id: "ch-rock-crystal",
    category: "charms",
    name: "Горный хрусталь · кристальная актуальность",
    mood: "Прозрачные грани играют на свету — словно кристаллы льда и бриллиантовая россыпь",
    materials: "натуральный горный хрусталь, гранёные бусины, подвеска-сумочка",
    size: "универсальный",
    price: "2 200 ₽",
    image: charmRockCrystal,
  },
  {
    id: "ch-black-agate-faceted",
    category: "charms",
    name: "Чёрный агат · тёмная магия деталей",
    mood: "Многогранный чёрный агат — идеальный акцент для сумки, рюкзака или пояса",
    materials: "натуральный многогранный чёрный агат, фурнитура латунь с родиевым покрытием",
    size: "универсальный",
    price: "2 300 ₽",
    image: charmBlackAgateFaceted,
  },
  {
    id: "ch-hematite-horse",
    category: "charms",
    name: "Гематит · подвеска-лошадка",
    mood: "Стальной блеск гематита и изящная лошадка — обвес с характером для сумки или ремня",
    materials: "натуральный гематит, подвеска-лошадка и сердце, металлическая фурнитура",
    size: "универсальный",
    price: "1 300 ₽",
    image: charmHematiteHorse,
  },
  {
    id: "nk-black-agate-heart",
    category: "necklaces",
    name: "Чёрный агат · колье с сердцем",
    mood: "Гранёный чёрный агат, родированная цепь и подвеска-сердце — драматичная элегантность",
    materials: "натуральный чёрный агат, цепь и фурнитура с родиевым покрытием, подвеска-сердце",
    size: "регулируемая длина",
    price: "по запросу",
    image: necklaceBlackAgateHeart,
    badges: ["На заказ"],
  },
  {
    id: "set-hematite-rhodium",
    category: "necklaces",
    name: "Гематит и родий · комплект колье и браслет",
    mood: "Гранёный гематит и родированная цепь — стальной блеск в дуэте украшений",
    materials: "натуральный гематит, цепь с родиевым покрытием, подвески-сердца",
    size: "браслет 18+ см, колье регулируемое",
    price: "1 800 ₽ (браслет)",
    image: setHematiteRhodium,
    badges: ["На заказ"],
  },
];
