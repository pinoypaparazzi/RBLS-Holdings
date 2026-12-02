/**
 * Central image registry: EVERY photograph on the site is referenced here.
 *
 * All current photos are temporary, illustrative stock placeholders for the
 * presentation prototype (see assets/images/placeholders/CREDITS.md). They do
 * not show RBLS HOLDINGS assets, projects, people or the Chairman.
 *
 * To replace a photo: put the new file in assets/images/ (e.g.
 * assets/images/final/), change the matching import below, update the alt
 * text, and set `placeholder: false`. Every page using it updates.
 */
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/locales';
import type { SectorSlug } from './sectors';

import heroEnergy from '../../assets/images/placeholders/hero-energy-storage-night.jpg';
import heroEngineers from '../../assets/images/placeholders/hero-engineers-site.jpg';
import portDusk from '../../assets/images/placeholders/port-dusk-aerial.jpg';
import skylineSunset from '../../assets/images/placeholders/city-skyline-sunset.jpg';
import energyTanks from '../../assets/images/placeholders/sector-energy-storage-tanks.jpg';
import solarFarm from '../../assets/images/placeholders/sector-solar-farm.jpg';
import workforceTeam from '../../assets/images/placeholders/sector-workforce-team.jpg';
import realEstateAerial from '../../assets/images/placeholders/sector-real-estate-aerial.jpg';
import meeting from '../../assets/images/placeholders/sector-other-investments-meeting.jpg';
import glassBuilding from '../../assets/images/placeholders/corporate-glass-building.jpg';
import towerFacade from '../../assets/images/placeholders/corporate-tower-facade.jpg';
import chairmanPlaceholder from '../../assets/images/placeholders/chairman-portrait-placeholder.jpg';
import mountainsDusk from '../../assets/images/placeholders/mission-mountains-dusk.jpg';
import cityNight from '../../assets/images/placeholders/city-night-skyline.jpg';
import documentsReview from '../../assets/images/placeholders/article-documents-review.jpg';
import engineerPlant from '../../assets/images/placeholders/article-engineer-plant.jpg';
import solarAerial from '../../assets/images/placeholders/article-solar-aerial.jpg';

export interface SiteImage {
  src: ImageMetadata;
  alt: Record<Lang, string>;
  /** CSS object-position for cropping, e.g. 'center 40%'. */
  position?: string;
  /** true = temporary stock placeholder that must be replaced before launch. */
  placeholder: boolean;
}

const img = (src: ImageMetadata, en: string, zh: string, ar: string, position?: string): SiteImage => ({
  src,
  alt: { en, 'zh-cn': zh, ar },
  position,
  placeholder: true,
});

export const IMAGES = {
  heroEnergy: img(heroEnergy, 'Fuel storage tanks illuminated at night', '夜间灯光下的燃料储罐', 'خزانات تخزين وقود مضاءة ليلًا', 'center 60%'),
  heroEngineers: img(heroEngineers, 'Engineers in hard hats reviewing plans on site', '工程师在现场佩戴安全帽查看图纸', 'مهندسون يرتدون خوذات السلامة يراجعون المخططات في الموقع', '60% 30%'),
  portDusk: img(portDusk, 'Container port with cranes at dusk', '黄昏时分的集装箱港口与起重机', 'ميناء حاويات ورافعات عند الغسق', 'center 55%'),
  skylineSunset: img(skylineSunset, 'Metro Manila skyline at sunset', '日落时分的马尼拉大都会天际线', 'أفق مانيلا الكبرى عند الغروب', 'center 45%'),
  energyTanks: img(energyTanks, 'Industrial storage tanks under a dramatic sky', '天空下的工业储罐', 'خزانات تخزين صناعية تحت سماء ملبّدة', 'center 65%'),
  solarFarm: img(solarFarm, 'Solar farm with mountains in the background', '以群山为背景的太阳能电站', 'محطة طاقة شمسية وخلفها جبال', 'center 60%'),
  workforceTeam: img(workforceTeam, 'Team in safety gear at a construction site', '施工现场身着安全装备的团队', 'فريق يرتدي معدات السلامة في موقع بناء', 'center 40%'),
  realEstateAerial: img(realEstateAerial, 'Aerial view of modern commercial towers in Metro Manila', '马尼拉大都会现代商业楼宇鸟瞰', 'منظر جوي لأبراج تجارية حديثة في مانيلا الكبرى'),
  meeting: img(meeting, 'Business professionals in a meeting', '商务人士在会议中', 'مهنيون في اجتماع عمل', 'center 35%'),
  glassBuilding: img(glassBuilding, 'Modern glass office building', '现代玻璃幕墙办公楼', 'مبنى مكاتب زجاجي حديث', 'center 35%'),
  towerFacade: img(towerFacade, 'Glass tower facade against the sky', '映衬天空的玻璃塔楼外立面', 'واجهة برج زجاجي في مواجهة السماء'),
  chairmanPlaceholder: img(
    chairmanPlaceholder,
    'Illustrative silhouette placeholder, not a photograph of the Chairman',
    '示意性剪影占位图，并非董事长本人照片',
    'صورة ظلية توضيحية مؤقتة، وليست صورة لرئيس مجلس الإدارة',
    '78% center',
  ),
  mountainsDusk: img(mountainsDusk, 'Mountain range at dusk', '黄昏时分的山脉', 'سلسلة جبال عند الغسق'),
  cityNight: img(cityNight, 'Metro Manila city lights at night', '马尼拉大都会夜景', 'أضواء مانيلا الكبرى ليلًا', 'center 70%'),
  documentsReview: img(documentsReview, 'Documents being reviewed at a table', '在桌前审阅文件', 'مراجعة مستندات على طاولة'),
  engineerPlant: img(engineerPlant, 'Engineer inspecting industrial equipment', '工程师检查工业设备', 'مهندس يفحص معدات صناعية', '70% 30%'),
  solarAerial: img(solarAerial, 'Aerial view of rows of solar panels', '成排太阳能板的航拍', 'منظر جوي لصفوف من الألواح الشمسية'),
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof IMAGES;

/** The four panels of the home page hero, in reading order. */
export const HERO_PANELS: ImageKey[] = ['heroEnergy', 'heroEngineers', 'portDusk', 'skylineSunset'];

/** Banner photo for each business sector. */
export const SECTOR_IMAGES: Record<SectorSlug, ImageKey> = {
  'energy-infrastructure': 'energyTanks',
  'renewable-energy-solar': 'solarFarm',
  'workforce-solutions': 'workforceTeam',
  'trading-supply-chain': 'portDusk',
  'real-estate': 'realEstateAerial',
  manufacturing: 'engineerPlant',
  'digital-banking': 'towerFacade',
  'other-investments': 'meeting',
};

/** Banner photo for each inner page (language-neutral path). */
export const PAGE_IMAGES: Record<string, ImageKey> = {
  '/about/': 'towerFacade',
  '/chairman/': 'cityNight',
  '/sectors/': 'skylineSunset',
  '/corporate-identity/': 'glassBuilding',
  '/mission-vision/': 'mountainsDusk',
  '/insights/': 'documentsReview',
  '/contact/': 'cityNight',
};

export function isImageKey(key: string | undefined): key is ImageKey {
  return !!key && key in IMAGES;
}
