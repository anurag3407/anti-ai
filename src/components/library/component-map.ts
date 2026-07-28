import { ComponentType, lazy } from 'react'

// Navigation
const FloatingPillNavbar = lazy(() => import('./navigation/FloatingPillNavbar'))
const BrutalSlabNavbar = lazy(() => import('./navigation/BrutalSlabNavbar'))
const NewspaperMastheadNav = lazy(() => import('./navigation/NewspaperMastheadNav'))
const TerminalCommandNav = lazy(() => import('./navigation/TerminalCommandNav'))
const SideRailNavigation = lazy(() => import('./navigation/SideRailNavigation'))
const MegaMenuPanel = lazy(() => import('./navigation/MegaMenuPanel'))
const BreadcrumbTrail = lazy(() => import('./navigation/BreadcrumbTrail'))
const TabBarUnderline = lazy(() => import('./navigation/TabBarUnderline'))
const TabBarPill = lazy(() => import('./navigation/TabBarPill'))
const PaginationNumbered = lazy(() => import('./navigation/PaginationNumbered'))
const StepIndicator = lazy(() => import('./navigation/StepIndicator'))
const CommandPalette = lazy(() => import('./navigation/CommandPalette'))

// Heroes
const MarqueeHero = lazy(() => import('./heroes/MarqueeHero'))
const SplitDiptychHero = lazy(() => import('./heroes/SplitDiptychHero'))
const StatLedHero = lazy(() => import('./heroes/StatLedHero'))
const QuoteLedHero = lazy(() => import('./heroes/QuoteLedHero'))
const LetterHero = lazy(() => import('./heroes/LetterHero'))
const PhotographicFoldHero = lazy(() => import('./heroes/PhotographicFoldHero'))
const BentoGridHero = lazy(() => import('./heroes/BentoGridHero'))
const DemoVideoHero = lazy(() => import('./heroes/DemoVideoHero'))
const MockupSplitHero = lazy(() => import('./heroes/MockupSplitHero'))
const IllustrationHero = lazy(() => import('./heroes/IllustrationHero'))
const ManifestoHero = lazy(() => import('./heroes/ManifestoHero'))
const TerminalTypingHero = lazy(() => import('./heroes/TerminalTypingHero'))

// Layouts
const BentoGrid = lazy(() => import('./layouts/BentoGrid'))
const FeatureStack = lazy(() => import('./layouts/FeatureStack'))
const TabularSpecSheet = lazy(() => import('./layouts/TabularSpecSheet'))
const StepSequence = lazy(() => import('./layouts/StepSequence'))
const AnnotatedScreenshot = lazy(() => import('./layouts/AnnotatedScreenshot'))
const ProductCardGrid = lazy(() => import('./layouts/ProductCardGrid'))
const LogoWall = lazy(() => import('./layouts/LogoWall'))
const PricingTable = lazy(() => import('./layouts/PricingTable'))
const FAQAccordion = lazy(() => import('./layouts/FAQAccordion'))
const SplitStudio = lazy(() => import('./layouts/SplitStudio'))
const IndexFirstLinkList = lazy(() => import('./layouts/IndexFirstLinkList'))
const EcosystemIndexGrid = lazy(() => import('./layouts/EcosystemIndexGrid'))

// Cards
const FeatureCard = lazy(() => import('./cards/FeatureCard'))
const PricingCard = lazy(() => import('./cards/PricingCard'))
const TestimonialCard = lazy(() => import('./cards/TestimonialCard'))
const ProfileCard = lazy(() => import('./cards/ProfileCard'))
const BlogPostCard = lazy(() => import('./cards/BlogPostCard'))
const ProductCard = lazy(() => import('./cards/ProductCard'))
const StatCard = lazy(() => import('./cards/StatCard'))
const IconTileCard = lazy(() => import('./cards/IconTileCard'))
const GlassmorphismCard = lazy(() => import('./cards/GlassmorphismCard'))
const TerminalOutputCard = lazy(() => import('./cards/TerminalOutputCard'))
const ComparisonCard = lazy(() => import('./cards/ComparisonCard'))
const TimelineEventCard = lazy(() => import('./cards/TimelineEventCard'))

// Forms
const TextInput = lazy(() => import('./forms/TextInput'))
const Textarea = lazy(() => import('./forms/Textarea'))
const SelectDropdown = lazy(() => import('./forms/SelectDropdown'))
const CheckboxGroup = lazy(() => import('./forms/CheckboxGroup'))
const RadioGroup = lazy(() => import('./forms/RadioGroup'))
const ToggleSwitch = lazy(() => import('./forms/ToggleSwitch'))
const RangeSlider = lazy(() => import('./forms/RangeSlider'))
const SearchInput = lazy(() => import('./forms/SearchInput'))
const MultiSelectChips = lazy(() => import('./forms/MultiSelectChips'))
const DatePicker = lazy(() => import('./forms/DatePicker'))
const FileUploadDropzone = lazy(() => import('./forms/FileUploadDropzone'))
const InlineFormCTA = lazy(() => import('./forms/InlineFormCTA'))

// Data display
const DataTable = lazy(() => import('./data-display/DataTable'))
const StatStrip = lazy(() => import('./data-display/StatStrip'))
const ProgressBar = lazy(() => import('./data-display/ProgressBar'))
const CircularProgress = lazy(() => import('./data-display/CircularProgress'))
const BadgeTag = lazy(() => import('./data-display/BadgeTag'))
const AvatarGroup = lazy(() => import('./data-display/AvatarGroup'))
const CalendarHeatmap = lazy(() => import('./data-display/CalendarHeatmap'))
const KeyValueList = lazy(() => import('./data-display/KeyValueList'))
const ChangelogFeed = lazy(() => import('./data-display/ChangelogFeed'))
const CodeBlockDisplay = lazy(() => import('./data-display/CodeBlockDisplay'))
const ComparisonTable = lazy(() => import('./data-display/ComparisonTable'))
const MetricDashboardTile = lazy(() => import('./data-display/MetricDashboardTile'))

// Feedback
const ToastNotification = lazy(() => import('./feedback/ToastNotification'))
const AlertBanner = lazy(() => import('./feedback/AlertBanner'))
const SkeletonLoader = lazy(() => import('./feedback/SkeletonLoader'))
const Spinner = lazy(() => import('./feedback/Spinner'))
const EmptyState = lazy(() => import('./feedback/EmptyState'))
const ErrorBoundaryDisplay = lazy(() => import('./feedback/ErrorBoundaryDisplay'))
const SuccessCheckmark = lazy(() => import('./feedback/SuccessCheckmark'))
const ProgressStepper = lazy(() => import('./feedback/ProgressStepper'))
const Tooltip = lazy(() => import('./feedback/Tooltip'))
const Snackbar = lazy(() => import('./feedback/Snackbar'))
const UndoToast = lazy(() => import('./feedback/UndoToast'))
const LoadingBar = lazy(() => import('./feedback/LoadingBar'))

// Overlays
const ModalDialog = lazy(() => import('./overlays/ModalDialog'))
const SlideOverDrawer = lazy(() => import('./overlays/SlideOverDrawer'))
const DropdownMenu = lazy(() => import('./overlays/DropdownMenu'))
const ContextMenu = lazy(() => import('./overlays/ContextMenu'))
const Popover = lazy(() => import('./overlays/Popover'))
const CommandPaletteModal = lazy(() => import('./overlays/CommandPaletteModal'))
const BottomSheet = lazy(() => import('./overlays/BottomSheet'))
const Lightbox = lazy(() => import('./overlays/Lightbox'))
const CookieConsentBar = lazy(() => import('./overlays/CookieConsentBar'))
const StickyBottomCTA = lazy(() => import('./overlays/StickyBottomCTA'))
const FullScreenTakeover = lazy(() => import('./overlays/FullScreenTakeover'))
const HoverCard = lazy(() => import('./overlays/HoverCard'))

// Typography
const DisplayHeadingSet = lazy(() => import('./typography/DisplayHeadingSet'))
const PullQuote = lazy(() => import('./typography/PullQuote'))
const DropCapParagraph = lazy(() => import('./typography/DropCapParagraph'))
const FootnoteMarginalia = lazy(() => import('./typography/FootnoteMarginalia'))
const DefinitionList = lazy(() => import('./typography/DefinitionList'))
const NumberedListEditorial = lazy(() => import('./typography/NumberedListEditorial'))
const LinkStylesCollection = lazy(() => import('./typography/LinkStylesCollection'))
const TextHighlightMark = lazy(() => import('./typography/TextHighlightMark'))

// Media
const ImageGalleryMasonry = lazy(() => import('./media/ImageGalleryMasonry'))
const VideoEmbed = lazy(() => import('./media/VideoEmbed'))
const AudioPlayer = lazy(() => import('./media/AudioPlayer'))
const MarqueeScrollBanner = lazy(() => import('./media/MarqueeScrollBanner'))

export const componentMap: Record<string, ComponentType> = {
  'floating-pill-navbar': FloatingPillNavbar,
  'brutal-slab-navbar': BrutalSlabNavbar,
  'newspaper-masthead-nav': NewspaperMastheadNav,
  'terminal-command-nav': TerminalCommandNav,
  'side-rail-navigation': SideRailNavigation,
  'mega-menu-panel': MegaMenuPanel,
  'breadcrumb-trail': BreadcrumbTrail,
  'tab-bar-underline': TabBarUnderline,
  'tab-bar-pill': TabBarPill,
  'pagination-numbered': PaginationNumbered,
  'step-indicator': StepIndicator,
  'command-palette': CommandPalette,
  'marquee-hero': MarqueeHero,
  'split-diptych-hero': SplitDiptychHero,
  'stat-led-hero': StatLedHero,
  'quote-led-hero': QuoteLedHero,
  'letter-hero': LetterHero,
  'photographic-fold-hero': PhotographicFoldHero,
  'bento-grid-hero': BentoGridHero,
  'demo-video-clipped-hero': DemoVideoHero,
  'mockup-split-hero': MockupSplitHero,
  'illustration-centerpiece-hero': IllustrationHero,
  'manifesto-hero': ManifestoHero,
  'terminal-typing-hero': TerminalTypingHero,
  'bento-grid': BentoGrid,
  'feature-stack': FeatureStack,
  'tabular-spec-sheet': TabularSpecSheet,
  'step-sequence': StepSequence,
  'annotated-screenshot': AnnotatedScreenshot,
  'product-card-grid': ProductCardGrid,
  'logo-wall': LogoWall,
  'pricing-table': PricingTable,
  'faq-accordion': FAQAccordion,
  'split-studio': SplitStudio,
  'index-first-links': IndexFirstLinkList,
  'ecosystem-index-grid': EcosystemIndexGrid,
  'feature-card': FeatureCard,
  'pricing-card': PricingCard,
  'testimonial-card': TestimonialCard,
  'profile-card': ProfileCard,
  'blog-post-card': BlogPostCard,
  'product-card': ProductCard,
  'stat-card': StatCard,
  'icon-tile-card': IconTileCard,
  'glassmorphism-card': GlassmorphismCard,
  'terminal-output-card': TerminalOutputCard,
  'comparison-card': ComparisonCard,
  'timeline-event-card': TimelineEventCard,
  'text-input': TextInput,
  'textarea': Textarea,
  'select-dropdown': SelectDropdown,
  'checkbox-group': CheckboxGroup,
  'radio-group': RadioGroup,
  'toggle-switch': ToggleSwitch,
  'range-slider': RangeSlider,
  'search-input': SearchInput,
  'multi-select-chips': MultiSelectChips,
  'date-picker': DatePicker,
  'file-upload-dropzone': FileUploadDropzone,
  'inline-form-cta': InlineFormCTA,
  'data-table': DataTable,
  'stat-strip': StatStrip,
  'progress-bar': ProgressBar,
  'circular-progress': CircularProgress,
  'badge-tag': BadgeTag,
  'avatar-group': AvatarGroup,
  'calendar-heatmap': CalendarHeatmap,
  'key-value-list': KeyValueList,
  'changelog-feed': ChangelogFeed,
  'code-block-header': CodeBlockDisplay,
  'comparison-table': ComparisonTable,
  'metric-dashboard-tile': MetricDashboardTile,
  'toast-notification': ToastNotification,
  'alert-banner': AlertBanner,
  'skeleton-loader': SkeletonLoader,
  'spinner': Spinner,
  'empty-state': EmptyState,
  'error-boundary-display': ErrorBoundaryDisplay,
  'success-checkmark': SuccessCheckmark,
  'progress-stepper': ProgressStepper,
  'tooltip': Tooltip,
  'snackbar': Snackbar,
  'undo-toast': UndoToast,
  'loading-bar': LoadingBar,
  'modal-dialog': ModalDialog,
  'slide-over-drawer': SlideOverDrawer,
  'dropdown-menu': DropdownMenu,
  'context-menu': ContextMenu,
  'popover': Popover,
  'command-palette-modal': CommandPaletteModal,
  'bottom-sheet': BottomSheet,
  'lightbox': Lightbox,
  'cookie-consent-bar': CookieConsentBar,
  'sticky-bottom-cta': StickyBottomCTA,
  'fullscreen-takeover': FullScreenTakeover,
  'hover-card': HoverCard,
  'display-heading-set': DisplayHeadingSet,
  'pull-quote': PullQuote,
  'drop-cap-paragraph': DropCapParagraph,
  'footnote-marginalia': FootnoteMarginalia,
  'definition-list': DefinitionList,
  'numbered-list-editorial': NumberedListEditorial,
  'link-styles': LinkStylesCollection,
  'text-highlight-marks': TextHighlightMark,
  'image-gallery-masonry': ImageGalleryMasonry,
  'video-embed': VideoEmbed,
  'audio-player': AudioPlayer,
  'marquee-scroll-banner': MarqueeScrollBanner,
}
