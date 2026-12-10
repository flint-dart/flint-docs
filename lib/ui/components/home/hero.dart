import 'dart:async';

import 'package:flint_dart/ui.dart';

import '../../../support/product_versions.dart';
import '../copy_text.dart';
import '../detect_os.dart';

class HomeHero extends StatefulComponent {
  int _activeTab = 0;
  String _selectedOs = 'linux';
  bool _copiedInstall = false;
  bool _copiedCode = false;

  @override
  void didMount() {
    final detected = detectOperatingSystem();
    if (detected != null && detected != _selectedOs) {
      setState(() => _selectedOs = detected);
    }
  }

  void _copyInstallCommand(String command) {
    copyText(command);
    setState(() => _copiedInstall = true);
    Timer(const Duration(seconds: 2), () {
      setState(() => _copiedInstall = false);
    });
  }

  void _copyCurrentCode(String code) {
    copyText(code);
    setState(() => _copiedCode = true);
    Timer(const Duration(seconds: 2), () {
      setState(() => _copiedCode = false);
    });
  }

  String _getInstallCmd() {
    if (_selectedOs == 'windows') {
      return 'powershell -c "irm https://flintdart.dev/install.ps1 | iex"';
    }
    return 'curl -fsSL https://flintdart.dev/install.sh | sh';
  }

  @override
  FlintNode build() {
    final installCmd = _getInstallCmd();
    final currentSnippet = _snippets[_activeTab];

    return Container(
      dartStyle: DartStyle(
        position: Position.relative,
        overflow: Overflow.hidden,
        width: SizeValue.percent(100),
        minWidth: 0,
        minHeight: SizeValue('calc(100vh - 68px)'),
        borderBottom: Border(color: ThemeToken.color('line'), width: 1),
        background: ThemeToken.color('bg'),
        light: DartStyle(
          background: Background.layers([
            Gradient.radialCircle(
              at: const GradientPosition.percent(15, 0),
              stops: const [
                GradientStop(Color.rgba(52, 211, 153, 0.22), 0),
                GradientStop(Colors.transparent, 45),
              ],
            ),
            Gradient.radialCircle(
              at: const GradientPosition.percent(85, 10),
              stops: const [
                GradientStop(Color.rgba(56, 189, 248, 0.2), 0),
                GradientStop(Colors.transparent, 45),
              ],
            ),
            Gradient.radialCircle(
              at: const GradientPosition.percent(50, 60),
              stops: const [
                GradientStop(Color.rgba(167, 139, 250, 0.12), 0),
                GradientStop(Colors.transparent, 55),
              ],
            ),
            Gradient.linear(
              155,
              const [
                GradientStop(Color('#f8fffb'), 0),
                GradientStop(Color('#f0faf5'), 48),
                GradientStop(Color('#eaf6fa'), 100),
              ],
            ),
          ]),
        ),
        dark: DartStyle(
          background: Background.layers([
            Gradient.radialCircle(
              at: const GradientPosition.percent(12, 0),
              stops: const [
                GradientStop(Color.rgba(16, 185, 129, 0.18), 0),
                GradientStop(Colors.transparent, 42),
              ],
            ),
            Gradient.radialCircle(
              at: const GradientPosition.percent(88, 12),
              stops: const [
                GradientStop(Color.rgba(14, 165, 233, 0.18), 0),
                GradientStop(Colors.transparent, 44),
              ],
            ),
            Gradient.radialCircle(
              at: const GradientPosition.percent(50, 50),
              stops: const [
                GradientStop(Color.rgba(139, 92, 246, 0.1), 0),
                GradientStop(Colors.transparent, 55),
              ],
            ),
            Gradient.linear(
              160,
              [
                GradientStop(ThemeToken.color('bg'), 0),
                GradientStop(ThemeToken.color('panel'), 55),
                GradientStop(ThemeToken.color('panelStrong'), 100),
              ],
            ),
          ]),
        ),
      ),
      children: [
        _ambientGrid(),
        _ambientGlowOrb(
          top: '8%',
          left: '4%',
          width: 380,
          height: 380,
          color: Color.rgba(52, 211, 153, 0.15),
        ),
        _ambientGlowOrb(
          bottom: '12%',
          right: '5%',
          width: 440,
          height: 440,
          color: Color.rgba(56, 189, 248, 0.14),
        ),
        Container(
          dartStyle: const DartStyle(
            position: Position.relative,
            zIndex: 2,
            width: SizeValue.percent(100),
            maxWidth: SizeValue.percent(100),
            minWidth: 0,
            padding: EdgeInsets.symmetric(horizontal: 16, vertical: 32),
            md: DartStyle(
                padding: EdgeInsets.symmetric(horizontal: 36, vertical: 48)),
            lg: DartStyle(
                padding: EdgeInsets.symmetric(horizontal: 56, vertical: 56)),
            xl: DartStyle(
                padding: EdgeInsets.symmetric(horizontal: 80, vertical: 64)),
          ),
          children: [
            _topAnnouncementPill(),
            Container(
              dartStyle: DartStyle(
                display: Display.grid,
                gridTemplateColumns: GridTemplateColumns.one,
                gap: 32,
                alignItems: AlignItems.center,
                width: const SizeValue.percent(100),
                minWidth: 0,
                lg: DartStyle(
                  gridTemplateColumns:
                      GridTemplateColumns.repeat(2, GridTrack.oneFr),
                  gap: 40,
                ),
                xl: DartStyle(
                  gridTemplateColumns:
                      GridTemplateColumns.repeat(2, GridTrack.oneFr),
                  gap: 64,
                ),
              ),
              children: [
                _heroLeftColumn(installCmd),
                _heroRightIdeWindow(currentSnippet),
              ],
            ),
            _ecosystemProofBanner(),
          ],
        ),
      ],
    );
  }

  // ---------------------------------------------------------------------------
  // 1. TOP ANNOUNCEMENT PILL
  // ---------------------------------------------------------------------------
  FlintNode _topAnnouncementPill() {
    return Row(
      dartStyle: const DartStyle(
        display: Display.flex,
        justifyContent: JustifyContent.center,
        width: SizeValue.percent(100),
        minWidth: 0,
        margin: EdgeInsets.only(bottom: 28),
      ),
      children: [
        Link(
          href: '/whats-new',
          dartStyle: DartStyle(
            display: Display.inlineFlex,
            alignItems: AlignItems.center,
            justifyContent: JustifyContent.center,
            flexWrap: FlexWrap.wrap,
            gap: 10,
            maxWidth: SizeValue.percent(100),
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
            radius: 14,
            border: Border.all(color: Color.rgba(16, 185, 129, 0.3)),
            background: ThemeToken.color('panel'),
            shadow: Shadow(
              y: 8,
              blur: 24,
              spread: -8,
              color: Color.rgba(16, 185, 129, 0.25),
            ),
            light: const DartStyle(
              background: Color.rgba(255, 255, 255, 0.85),
            ),
            dark: const DartStyle(
              background: Color.rgba(15, 23, 42, 0.75),
            ),
            transition: StyleTransition.all(milliseconds: 180),
            hover: DartStyle(
              transform: StyleTransform.translateY(-1),
              border: Border.all(color: Color.rgba(52, 211, 153, 0.6)),
            ),
          ),
          children: [
            Container(
              dartStyle: DartStyle(
                width: 8,
                height: 8,
                radius: 999,
                background: Color('#10b981'),
                shadow: const Shadow(
                  y: 0,
                  blur: 10,
                  spread: 2,
                  color: Color('#10b981'),
                ),
              ),
            ),
            Text.span(
              'Flint ${ProductVersions.flintDartVersionLabel} Released',
              dartStyle: DartStyle(
                fontSize: 12,
                fontWeight: 900,
                color: ThemeToken.color('primary'),
              ),
            ),
            Text.span(
              '•',
              dartStyle: DartStyle(
                fontSize: 12,
                color: ThemeToken.color('muted'),
              ),
            ),
            Text.span(
              'Explore Native MCP, AI & Full-Stack Dart',
              dartStyle: DartStyle(
                fontSize: 12,
                fontWeight: 700,
                color: ThemeToken.color('text'),
              ),
            ),
            Icon(Icons.chevronRight,
                size: 14, color: ThemeToken.color('primary')),
          ],
        ),
      ],
    );
  }

  // ---------------------------------------------------------------------------
  // 2. HERO LEFT COLUMN
  // ---------------------------------------------------------------------------
  FlintNode _heroLeftColumn(String installCmd) {
    return Column(
      dartStyle: const DartStyle(
        gap: 0,
        alignItems: AlignItems.start,
        width: SizeValue.percent(100),
        minWidth: 0,
      ),
      children: [
        Container(
          dartStyle: DartStyle(
            display: Display.inlineFlex,
            alignItems: AlignItems.center,
            flexWrap: FlexWrap.wrap,
            gap: 8,
            maxWidth: SizeValue.percent(100),
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
            radius: 14,
            background: Color.rgba(16, 185, 129, 0.12),
            border: Border.all(color: Color.rgba(16, 185, 129, 0.28)),
            color: Color('#10b981'),
            fontSize: 12,
            fontWeight: 900,
            letterSpacing: 0.5,
          ),
          children: [
            Icon(Icons.zap, size: 15, color: Color('#10b981')),
            Text.span('FULL-STACK DART FRAMEWORK & ECOSYSTEM'),
          ],
        ),
        Text.h1(
          'Flint Dart',
          dartStyle: DartStyle(
            margin: const EdgeInsets.only(top: 14, bottom: 0),
            maxWidth: 820,
            fontSize: 36,
            lineHeight: 1.08,
            letterSpacing: -1.2,
            fontWeight: 900,
            color: Color('transparent'),
            background: Gradient.linear(
              110,
              const [
                GradientStop(Color('#10b981'), 0),
                GradientStop(Color('#06b6d4'), 45),
                GradientStop(Color('#8b5cf6'), 100),
              ],
            ),
            backgroundClip: BackgroundClip.text,
            webkitBackgroundClip: BackgroundClip.text,
            sm: const DartStyle(fontSize: 44),
            md: const DartStyle(fontSize: 56),
            lg: const DartStyle(fontSize: 68),
            xl: const DartStyle(fontSize: 76),
          ),
        ),
        Text.h2(
          'Full-Stack APIs, Reactive Web UI, Client SDKs, Native AI & MCP — all in Dart.',
          dartStyle: DartStyle(
            margin: const EdgeInsets.only(top: 14, bottom: 0),
            maxWidth: 720,
            fontSize: 18,
            lineHeight: 1.3,
            fontWeight: 800,
            color: ThemeToken.color('text'),
            md: const DartStyle(fontSize: 23),
          ),
        ),
        Text.p(
          'Build production backends, SSR & reactive Web UI with Flint Dart, typed apps with Flint Client, multi-provider agents with Flint AI, and ChatGPT/Claude Connectors with Flint MCP.',
          dartStyle: DartStyle(
            margin: const EdgeInsets.only(top: 14, bottom: 0),
            maxWidth: 680,
            fontSize: 14,
            lineHeight: 1.65,
            color: ThemeToken.color('muted'),
            md: const DartStyle(fontSize: 16),
          ),
        ),
        // Interactive Install Command Box
        Container(
          dartStyle: DartStyle(
            width: SizeValue.percent(100),
            maxWidth: 620,
            margin: const EdgeInsets.only(top: 24),
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
            radius: 8,
            border: Border.all(
              color: Color.rgba(56, 189, 248, 0.25),
            ),
            background: Color.rgba(3, 7, 18, 0.75),
            color: Colors.white,
            display: Display.flex,
            alignItems: AlignItems.center,
            justifyContent: JustifyContent.between,
            gap: 12,
            minWidth: 0,
            backdropFilter: StyleFilter.blur(14),
          ),
          children: [
            Row(
              dartStyle: const DartStyle(
                display: Display.flex,
                alignItems: AlignItems.center,
                gap: 10,
                minWidth: 0,
                overflow: 'hidden',
                flex: '1 1 0',
              ),
              children: [
                Text.span(
                  '\$',
                  dartStyle: const DartStyle(
                    color: Color('#34d399'),
                    fontWeight: 900,
                    fontFamily: FontFamily.monospace,
                    fontSize: 14,
                  ),
                ),
                Text.span(
                  installCmd,
                  dartStyle: const DartStyle(
                    fontFamily: FontFamily.monospace,
                    fontSize: 12,
                    color: Color('#e2e8f0'),
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  ),
                ),
              ],
            ),
            Button(
              variant: ButtonVariant.ghost,
              size: ComponentSize.sm,
              onPressed: (_) => _copyInstallCommand(installCmd),
              dartStyle: DartStyle(
                display: Display.inlineFlex,
                alignItems: AlignItems.center,
                gap: 6,
                padding:
                    const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                radius: 6,
                background: _copiedInstall
                    ? Color.rgba(16, 185, 129, 0.25)
                    : Color.rgba(255, 255, 255, 0.1),
                color: _copiedInstall ? Color('#34d399') : Colors.white,
                fontSize: 12,
                fontWeight: 800,
                flexShrink: 0,
                transition: StyleTransition.all(milliseconds: 150),
              ),
              children: [
                Icon(
                  _copiedInstall ? Icons.check : Icons.copy,
                  size: 13,
                  color: _copiedInstall ? Color('#34d399') : Colors.white,
                ),
                Text.span(_copiedInstall ? 'Copied' : 'Copy'),
              ],
            ),
          ],
        ),
        // CTA Buttons
        Wrap(
          gap: 12,
          dartStyle: const DartStyle(
            width: SizeValue.percent(100),
            margin: EdgeInsets.only(top: 24),
          ),
          children: [
            Link(
              href: '/fullstack',
              tone: Tone.primary,
              dartStyle: DartStyle(
                display: Display.inlineFlex,
                alignItems: AlignItems.center,
                gap: 8,
                minHeight: 46,
                width: SizeValue.percent(100),
                justifyContent: JustifyContent.center,
                padding:
                    const EdgeInsets.symmetric(horizontal: 22, vertical: 12),
                radius: 8,
                fontSize: 15,
                fontWeight: 900,
                shadow: Shadow(
                  y: 12,
                  blur: 32,
                  spread: -10,
                  color: Color.rgba(16, 185, 129, 0.5),
                ),
                sm: const DartStyle(width: SizeValue.auto),
              ),
              children: [
                Text.span('Get Started Free'),
                Icon(Icons.arrowRight, size: 18),
              ],
            ),
            Link(
              href: '/guides',
              variant: ButtonVariant.outline,
              tone: Tone.neutral,
              dartStyle: const DartStyle(
                display: Display.inlineFlex,
                alignItems: AlignItems.center,
                gap: 8,
                minHeight: 46,
                width: SizeValue.percent(100),
                justifyContent: JustifyContent.center,
                padding: EdgeInsets.symmetric(horizontal: 20, vertical: 12),
                radius: 8,
                fontSize: 14,
                fontWeight: 800,
                sm: DartStyle(width: SizeValue.auto),
              ),
              children: [
                Icon(Icons.book, size: 16),
                Text.span('Documentation'),
              ],
            ),
            Link(
              href: 'https://github.com/flint-dart',
              variant: ButtonVariant.ghost,
              tone: Tone.neutral,
              dartStyle: const DartStyle(
                display: Display.inlineFlex,
                alignItems: AlignItems.center,
                gap: 8,
                minHeight: 46,
                width: SizeValue.percent(100),
                justifyContent: JustifyContent.center,
                padding: EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                radius: 8,
                fontSize: 14,
                fontWeight: 800,
                sm: DartStyle(width: SizeValue.auto),
              ),
              children: [
                Icon(Icons.code, size: 16),
                Text.span('GitHub'),
              ],
            ),
          ],
        ),
      ],
    );
  }

  // ---------------------------------------------------------------------------
  // 3. HERO RIGHT IDE / ECOSYSTEM LIVE PREVIEW
  // ---------------------------------------------------------------------------
  FlintNode _heroRightIdeWindow(_Snippet snippet) {
    return Container(
      dartStyle: DartStyle(
        position: Position.relative,
        zIndex: 2,
        width: SizeValue.percent(100),
        minWidth: 0,
        radius: 12,
        border: Border.all(
          color: Color.rgba(56, 189, 248, 0.25),
        ),
        background: Color('#050b0a'),
        color: Colors.white,
        shadow: Shadow(
          y: 28,
          blur: 70,
          spread: -28,
          color: Color.rgba(0, 0, 0, 0.8),
        ),
        overflow: Overflow.hidden,
      ),
      children: [
        // Editor Top Bar with macOS Window Controls & Tabs
        Container(
          dartStyle: DartStyle(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
            borderBottom: Border(
              color: Color.rgba(255, 255, 255, 0.1),
              width: 1,
            ),
            background: Color.rgba(255, 255, 255, 0.03),
            display: Display.flex,
            alignItems: AlignItems.center,
            justifyContent: JustifyContent.between,
            gap: 12,
            minWidth: 0,
          ),
          children: [
            Row(
              dartStyle: const DartStyle(
                alignItems: AlignItems.center,
                gap: 6,
                flexShrink: 0,
                display: Display.none,
                sm: DartStyle(display: Display.flex),
              ),
              children: [
                _macDot(const Color('#ef4444')),
                _macDot(const Color('#f59e0b')),
                _macDot(const Color('#10b981')),
              ],
            ),
            Row(
              dartStyle: const DartStyle(
                display: Display.flex,
                alignItems: AlignItems.center,
                flexWrap: FlexWrap.nowrap,
                gap: 4,
                minWidth: 0,
                flex: '1 1 0',
                overflowX: Overflow.auto,
                overflowY: Overflow.hidden,
              ),
              children: [
                for (var i = 0; i < _snippets.length; i++)
                  _ideTabButton(
                    index: i,
                    label: _snippets[i].tabLabel,
                    icon: _snippets[i].icon,
                    accent: _snippets[i].accentColor,
                    active: _activeTab == i,
                  ),
              ],
            ),
            Button(
              variant: ButtonVariant.ghost,
              size: ComponentSize.sm,
              onPressed: (_) => _copyCurrentCode(snippet.code),
              dartStyle: DartStyle(
                padding: const EdgeInsets.all(6),
                height: 28,
                width: 28,
                radius: 6,
                color: _copiedCode ? Color('#34d399') : Color('#94a3b8'),
                background: Color.rgba(255, 255, 255, 0.05),
                flexShrink: 0,
              ),
              children: [
                Icon(
                  _copiedCode ? Icons.check : Icons.copy,
                  size: 13,
                ),
              ],
            ),
          ],
        ),
        // Pillar Meta Header
        Container(
          dartStyle: DartStyle(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
            background: Color.rgba(255, 255, 255, 0.02),
            borderBottom: Border(
              color: Color.rgba(255, 255, 255, 0.06),
              width: 1,
            ),
            display: Display.flex,
            alignItems: AlignItems.center,
            justifyContent: JustifyContent.between,
            gap: 10,
            minWidth: 0,
          ),
          children: [
            Row(
              dartStyle: const DartStyle(
                display: Display.flex,
                alignItems: AlignItems.center,
                gap: 8,
                minWidth: 0,
                flex: '1 1 0',
              ),
              children: [
                Icon(snippet.icon, size: 16, color: snippet.accentColor),
                Text.strong(
                  snippet.pillarTitle,
                  dartStyle: const DartStyle(
                    fontSize: 13,
                    fontWeight: 900,
                    color: Colors.white,
                    flexShrink: 0,
                  ),
                ),
                Text.span(
                  '• ${snippet.filename}',
                  dartStyle: const DartStyle(
                    fontSize: 12,
                    color: Color('#94a3b8'),
                    fontFamily: FontFamily.monospace,
                    minWidth: 0,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  ),
                ),
              ],
            ),
            Link(
              href: snippet.href,
              dartStyle: DartStyle(
                fontSize: 12,
                fontWeight: 800,
                color: snippet.accentColor,
                display: Display.inlineFlex,
                alignItems: AlignItems.center,
                gap: 4,
                flexShrink: 0,
              ),
              children: [
                Text.span('Docs'),
                Icon(Icons.chevronRight, size: 14),
              ],
            ),
          ],
        ),
        // Code Display Window
        Container(
          dartStyle: const DartStyle(
            padding: EdgeInsets.all(14),
            maxHeight: 320,
            overflow: 'auto',
            fontFamily: FontFamily.monospace,
            fontSize: 12,
            lineHeight: 1.65,
            background: Color('#040807'),
            whiteSpace: 'pre',
            sm: DartStyle(
                padding: EdgeInsets.all(20), fontSize: 13, maxHeight: 400),
          ),
          children: [
            _syntaxHighlightedBlock(snippet.lines),
          ],
        ),
        // Bottom Terminal Status Strip
        Container(
          dartStyle: DartStyle(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
            borderTop: Border(
              color: Color.rgba(255, 255, 255, 0.08),
              width: 1,
            ),
            background: Color.rgba(255, 255, 255, 0.03),
            display: Display.flex,
            alignItems: AlignItems.center,
            justifyContent: JustifyContent.between,
            gap: 10,
            minWidth: 0,
          ),
          children: [
            Row(
              dartStyle: const DartStyle(
                display: Display.flex,
                alignItems: AlignItems.center,
                gap: 8,
                minWidth: 0,
                flex: '1 1 0',
              ),
              children: [
                Container(
                  dartStyle: DartStyle(
                    width: 6,
                    height: 6,
                    radius: 999,
                    background: snippet.accentColor,
                  ),
                ),
                Text.span(
                  snippet.statusMessage,
                  dartStyle: const DartStyle(
                    fontSize: 11,
                    color: Color('#94a3b8'),
                    fontFamily: FontFamily.monospace,
                    minWidth: 0,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  ),
                ),
              ],
            ),
            Text.span(
              'Pure Dart • Zero Glue',
              dartStyle: const DartStyle(
                fontSize: 11,
                fontWeight: 800,
                color: Color('#64748b'),
                display: Display.none,
                flexShrink: 0,
                sm: DartStyle(display: Display.inlineBlock),
              ),
            ),
          ],
        ),
      ],
    );
  }

  FlintNode _ideTabButton({
    required int index,
    required String label,
    required IconData icon,
    required Color accent,
    required bool active,
  }) {
    return Button(
      variant: ButtonVariant.ghost,
      size: ComponentSize.sm,
      onPressed: (_) => setState(() => _activeTab = index),
      dartStyle: DartStyle(
        display: Display.inlineFlex,
        alignItems: AlignItems.center,
        gap: 6,
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
        radius: 6,
        fontSize: 12,
        fontWeight: active ? 900 : 600,
        color: active ? Colors.white : const Color('#94a3b8'),
        background:
            active ? Color.rgba(255, 255, 255, 0.1) : Colors.transparent,
        borderBottom: active ? Border(color: accent, width: 2) : Border.none,
        flexShrink: 0,
      ),
      children: [
        Icon(icon, size: 13, color: active ? accent : const Color('#64748b')),
        Text.span(label),
      ],
    );
  }

  FlintNode _syntaxHighlightedBlock(List<_CodeLine> lines) {
    return Column(
      dartStyle: const DartStyle(
        gap: 2,
        alignItems: AlignItems.start,
        whiteSpace: 'pre',
      ),
      children: [
        for (var i = 0; i < lines.length; i++)
          Row(
            dartStyle: const DartStyle(
              display: Display.flex,
              alignItems: AlignItems.baseline,
              gap: 14,
              width: SizeValue.percent(100),
              whiteSpace: 'pre',
            ),
            children: [
              Text.span(
                '${i + 1}'.padLeft(2),
                dartStyle: const DartStyle(
                  color: Color('#475569'),
                  fontSize: 12,
                  width: 22,
                  display: Display.inlineBlock,
                ),
              ),
              Container(
                dartStyle: const DartStyle(
                  display: Display.inlineBlock,
                  whiteSpace: 'pre',
                ),
                children: [
                  for (final token in lines[i].tokens)
                    Text.span(
                      token.text,
                      dartStyle: DartStyle(
                        color: token.color,
                        fontWeight: token.bold ? 800 : 400,
                        whiteSpace: 'pre',
                      ),
                    ),
                ],
              ),
            ],
          ),
      ],
    );
  }

  // ---------------------------------------------------------------------------
  // 4. ECOSYSTEM PROOF BANNER
  // ---------------------------------------------------------------------------
  FlintNode _ecosystemProofBanner() {
    return Container(
      dartStyle: DartStyle(
        width: SizeValue.percent(100),
        minWidth: 0,
        margin: const EdgeInsets.only(top: 36),
        padding: const EdgeInsets.all(14),
        radius: 10,
        border: Border.all(color: ThemeToken.color('line')),
        background: ThemeToken.color('panel'),
        light: const DartStyle(
          background: Color.rgba(255, 255, 255, 0.75),
          shadow: Shadow(
            y: 12,
            blur: 32,
            spread: -16,
            color: Color.rgba(15, 23, 42, 0.15),
          ),
        ),
        dark: DartStyle(
          background: Color.rgba(15, 23, 42, 0.65),
          shadow: ThemeToken.shadow('glow'),
        ),
        backdropFilter: StyleFilter.blur(16),
        md: const DartStyle(
            margin: EdgeInsets.only(top: 48), padding: EdgeInsets.all(16)),
      ),
      children: [
        Container(
          dartStyle: DartStyle(
            display: Display.grid,
            gridTemplateColumns: GridTemplateColumns.one,
            gap: 16,
            width: const SizeValue.percent(100),
            minWidth: 0,
            md: const DartStyle(
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            ),
            lg: const DartStyle(
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            ),
          ),
          children: [
            _proofPill(
              Icons.server,
              'Full-Stack Web (SSR & ORM)',
              'Reactive Flint UI & API gateway',
              Color('#10b981'),
            ),
            _proofPill(
              Icons.code,
              'Flint MCP Server (v0.3)',
              'OAuth 2.1, ChatGPT & Claude tools',
              Color('#34d399'),
            ),
            _proofPill(
              Icons.globe,
              'Universal Client SDK',
              'Offline sync & typed channels',
              Color('#06b6d4'),
            ),
            _proofPill(
              Icons.sparkles,
              'Native AI Engine',
              'Multi-provider tool calling & LLMs',
              Color('#a855f7'),
            ),
          ],
        ),
      ],
    );
  }

  FlintNode _proofPill(
    IconData icon,
    String title,
    String sub,
    Color accent,
  ) {
    return Row(
      dartStyle: const DartStyle(
        display: Display.flex,
        alignItems: AlignItems.center,
        gap: 12,
        minWidth: 0,
      ),
      children: [
        Container(
          dartStyle: DartStyle(
            width: 36,
            height: 36,
            flexShrink: 0,
            display: Display.grid,
            alignItems: AlignItems.center,
            justifyContent: JustifyContent.center,
            radius: 8,
            background: Color.rgba(16, 185, 129, 0.14),
            color: accent,
          ),
          child: Icon(icon, size: 18),
        ),
        Column(
          dartStyle: const DartStyle(
            gap: 1,
            minWidth: 0,
            flex: '1 1 0',
          ),
          children: [
            Text.strong(
              title,
              dartStyle: DartStyle(
                fontSize: 13,
                color: ThemeToken.color('text'),
                lineHeight: 1.35,
              ),
            ),
            Text.span(
              sub,
              dartStyle: DartStyle(
                fontSize: 11,
                color: ThemeToken.color('muted'),
                lineHeight: 1.4,
              ),
            ),
          ],
        ),
      ],
    );
  }

  // ---------------------------------------------------------------------------
  // BACKGROUND AMBIENT GRAPHICS
  // ---------------------------------------------------------------------------
  FlintNode _ambientGrid() {
    return Container(
      props: const {'aria-hidden': 'true'},
      dartStyle: DartStyle(
        position: Position.absolute,
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        opacity: 0.45,
        maskImage: Gradient.linearTo(GradientDirection.bottom, const [
          GradientStop(Colors.black, 0),
          GradientStop(Colors.black, 65),
          GradientStop(Colors.transparent, 100),
        ]),
        background: Background.layers([
          const Color(
            'linear-gradient(rgba(16, 185, 129, 0.08) 1px, transparent 1px)',
          ),
          const Color(
            'linear-gradient(90deg, rgba(16, 185, 129, 0.08) 1px, transparent 1px)',
          ),
        ]),
      ),
      style: const {'background-size': '44px 44px, 44px 44px'},
    );
  }

  FlintNode _ambientGlowOrb({
    String? top,
    String? bottom,
    String? left,
    String? right,
    required double width,
    required double height,
    required Color color,
  }) {
    return Container(
      props: const {'aria-hidden': 'true'},
      dartStyle: DartStyle(
        position: Position.absolute,
        top: top,
        bottom: bottom,
        left: left,
        right: right,
        width: width,
        height: height,
        radius: 999,
        background: color,
        backdropFilter: StyleFilter.blur(70),
      ),
    );
  }

  FlintNode _macDot(Color color) {
    return Container(
      dartStyle: DartStyle(
        width: 10,
        height: 10,
        radius: 999,
        background: color,
      ),
    );
  }
}

// ---------------------------------------------------------------------------
// DATA MODELS & PREVIEW SNIPPETS
// ---------------------------------------------------------------------------
class _Snippet {
  final String tabLabel;
  final String pillarTitle;
  final String filename;
  final String href;
  final IconData icon;
  final Color accentColor;
  final String statusMessage;
  final String code;
  final List<_CodeLine> lines;

  _Snippet({
    required this.tabLabel,
    required this.pillarTitle,
    required this.filename,
    required this.href,
    required this.icon,
    required this.accentColor,
    required this.statusMessage,
    required this.code,
    required this.lines,
  });
}

class _CodeLine {
  final List<_Token> tokens;
  _CodeLine(this.tokens);
}

class _Token {
  final String text;
  final Color color;
  final bool bold;

  _Token(this.text, this.color, {this.bold = false});
}

final _kw = Color('#f43f5e'); // Keyword (import, class, async)
final _fn = Color('#38bdf8'); // Function / Method
final _typ = Color('#34d399'); // Type / Class
final _str = Color('#fbbf24'); // String literal
final _txt = Color('#e2e8f0'); // Plain text

final List<_Snippet> _snippets = [
  _Snippet(
    tabLabel: 'server.dart',
    pillarTitle: 'Flint Dart Web Server',
    filename: 'lib/controllers/project_controller.dart',
    href: '/fullstack',
    icon: Icons.server,
    accentColor: Color('#10b981'),
    statusMessage: 'HTTP 200 OK • 0.4ms latency • RLS Active',
    code: '''import 'package:flint_dart/flint_dart.dart';

void registerRoutes(Flint app) {
  app.get('/api/projects', (ctx) async {
    final user = await ctx.req.auth;
    final projects = await Project()
        .where('user_id', '=', user.id)
        .withRelation('deployments')
        .get();

    return ctx.res?.json({'status': true, 'data': projects});
  });
}''',
    lines: [
      _CodeLine([
        _Token('import ', _kw, bold: true),
        _Token("'package:flint_dart/flint_dart.dart'", _str),
        _Token(';', _txt),
      ]),
      _CodeLine([]),
      _CodeLine([
        _Token('void ', _typ),
        _Token('registerRoutes', _fn),
        _Token('(', _txt),
        _Token('Flint', _typ, bold: true),
        _Token(' app) {', _txt),
      ]),
      _CodeLine([
        _Token('  app.', _txt),
        _Token('get', _fn),
        _Token("('/api/projects', (ctx) ", _str),
        _Token('async', _kw, bold: true),
        _Token(' {', _txt),
      ]),
      _CodeLine([
        _Token('    final ', _kw),
        _Token('user = ', _txt),
        _Token('await ', _kw),
        _Token('ctx.req.', _txt),
        _Token('auth', _fn),
        _Token(';', _txt),
      ]),
      _CodeLine([
        _Token('    final ', _kw),
        _Token('projects = ', _txt),
        _Token('await ', _kw),
        _Token('Project', _typ, bold: true),
        _Token('()', _txt),
      ]),
      _CodeLine([
        _Token('        .', _txt),
        _Token('where', _fn),
        _Token("('user_id', '=', user.id)", _txt),
      ]),
      _CodeLine([
        _Token('        .', _txt),
        _Token('withRelation', _fn),
        _Token("('deployments')", _str),
      ]),
      _CodeLine([
        _Token('        .', _txt),
        _Token('get', _fn),
        _Token('();', _txt),
      ]),
      _CodeLine([]),
      _CodeLine([
        _Token('    return ', _kw, bold: true),
        _Token('ctx.res?.', _txt),
        _Token('json', _fn),
        _Token("({'status': true, 'data': projects});", _txt),
      ]),
      _CodeLine([
        _Token('  });', _txt),
      ]),
      _CodeLine([
        _Token('}', _txt),
      ]),
    ],
  ),
  _Snippet(
    tabLabel: 'client.dart',
    pillarTitle: 'Flint Client SDK',
    filename: 'lib/services/api_sync.dart',
    href: '/client',
    icon: Icons.globe,
    accentColor: Color('#06b6d4'),
    statusMessage: 'Client Ready • Typed response • In-memory cache',
    code: '''import 'package:flint_client/flint_client.dart';

Future<void> main() async {
  final client = FlintClient(
    baseUrl: 'https://api.flintdart.dev',
    debug: true,
  );

  final response = await client.get<Map<String, dynamic>>('/api/projects');
  if (response.isSuccess) {
    print('Projects: \${response.data}');
  }
}''',
    lines: [
      _CodeLine([
        _Token('import ', _kw, bold: true),
        _Token("'package:flint_client/flint_client.dart'", _str),
        _Token(';', _txt),
      ]),
      _CodeLine([]),
      _CodeLine([
        _Token('Future<', _typ),
        _Token('void', _typ),
        _Token('> ', _txt),
        _Token('main', _fn),
        _Token('() ', _txt),
        _Token('async', _kw, bold: true),
        _Token(' {', _txt),
      ]),
      _CodeLine([
        _Token('  final ', _kw),
        _Token('client = ', _txt),
        _Token('FlintClient', _typ, bold: true),
        _Token('(', _txt),
      ]),
      _CodeLine([
        _Token('    baseUrl: ', _txt),
        _Token("'https://api.flintdart.dev'", _str),
        _Token(',', _txt),
      ]),
      _CodeLine([
        _Token('    debug: ', _txt),
        _Token('true', _kw, bold: true),
        _Token(',', _txt),
      ]),
      _CodeLine([
        _Token('  );', _txt),
      ]),
      _CodeLine([]),
      _CodeLine([
        _Token('  final ', _kw),
        _Token('response = ', _txt),
        _Token('await ', _kw),
        _Token('client.', _txt),
        _Token('get', _fn),
        _Token('<', _txt),
        _Token('Map<String, dynamic>', _typ),
        _Token(">(", _txt),
        _Token("'/api/projects'", _str),
        _Token(');', _txt),
      ]),
      _CodeLine([
        _Token('  if ', _kw, bold: true),
        _Token('(response.', _txt),
        _Token('isSuccess', _fn),
        _Token(') {', _txt),
      ]),
      _CodeLine([
        _Token('    print(', _txt),
        _Token("'Projects: \${response.data}'", _str),
        _Token(');', _txt),
      ]),
      _CodeLine([
        _Token('  }', _txt),
      ]),
      _CodeLine([
        _Token('}', _txt),
      ]),
    ],
  ),
  _Snippet(
    tabLabel: 'ai_agent.dart',
    pillarTitle: 'Flint AI Engine',
    filename: 'lib/agents/metrics_agent.dart',
    href: '/ai',
    icon: Icons.sparkles,
    accentColor: Color('#a855f7'),
    statusMessage: 'Multi-Provider Mesh • AiGoal -> AiPlan -> AiRunResult',
    code: '''import 'package:flint_ai/flint_ai.dart';

Future<void> main() async {
  final ai = FlintAi();

  final result = await ai.run(
    agent: TaskAgent(),
    goal: const AiGoal(
      task: 'Analyze production server metrics',
      input: {'clusterId': 'eu-central-1'},
    ),
    userId: 'user-1',
  );

  print(result.output);
}''',
    lines: [
      _CodeLine([
        _Token('import ', _kw, bold: true),
        _Token("'package:flint_ai/flint_ai.dart'", _str),
        _Token(';', _txt),
      ]),
      _CodeLine([]),
      _CodeLine([
        _Token('Future<', _typ),
        _Token('void', _typ),
        _Token('> ', _txt),
        _Token('main', _fn),
        _Token('() ', _txt),
        _Token('async', _kw, bold: true),
        _Token(' {', _txt),
      ]),
      _CodeLine([
        _Token('  final ', _kw),
        _Token('ai = ', _txt),
        _Token('FlintAi', _typ, bold: true),
        _Token('();', _txt),
      ]),
      _CodeLine([]),
      _CodeLine([
        _Token('  final ', _kw),
        _Token('result = ', _txt),
        _Token('await ', _kw),
        _Token('ai.', _txt),
        _Token('run', _fn),
        _Token('(', _txt),
      ]),
      _CodeLine([
        _Token('    agent: ', _txt),
        _Token('TaskAgent', _typ, bold: true),
        _Token('(),', _txt),
      ]),
      _CodeLine([
        _Token('    goal: ', _txt),
        _Token('const ', _kw),
        _Token('AiGoal', _typ, bold: true),
        _Token('(', _txt),
      ]),
      _CodeLine([
        _Token('      task: ', _txt),
        _Token("'Analyze production metrics'", _str),
        _Token(',', _txt),
      ]),
      _CodeLine([
        _Token("      input: {'clusterId': 'eu-central-1'},", _txt),
      ]),
      _CodeLine([
        _Token('    ),', _txt),
      ]),
      _CodeLine([
        _Token('    userId: ', _txt),
        _Token("'user-1'", _str),
        _Token(',', _txt),
      ]),
      _CodeLine([
        _Token('  );', _txt),
      ]),
      _CodeLine([]),
      _CodeLine([
        _Token('  print(', _txt),
        _Token('result.output', _txt),
        _Token(');', _txt),
      ]),
      _CodeLine([
        _Token('}', _txt),
      ]),
    ],
  ),
  _Snippet(
    tabLabel: 'mcp_server.dart',
    pillarTitle: 'Flint MCP Server',
    filename: 'lib/mcp/eulogia_mcp.dart',
    href: '/mcp',
    icon: Icons.code,
    accentColor: Color('#10b981'),
    statusMessage: 'Streamable HTTP • OAuth 2.1 + PKCE • OpenAPI Actions Ready',
    code: '''import 'package:flint_dart/flint_dart.dart';
import 'package:flint_mcp/flint_mcp.dart';

void mountMcp(Flint app) {
  final mcp = McpServer(
    name: 'my-flint-app',
    version: '1.0.0',
    authenticator: McpAuth.apiKey(verifyApiKey),
  );

  mcp.tool(
    name: 'list_projects',
    description: 'List active projects from PostgreSQL',
    readOnly: true,
    requiredScopes: const ['projects:read'],
    inputSchema: McpSchema.object({
      'status': McpSchema.string(enumValues: ['active', 'planned']),
    }),
    handler: (ctx, args) async {
      final rows = await Project().all();
      return McpToolResult.json({'projects': rows});
    },
  );

  app.mountMcp(mcp, oauth: McpOAuthConfig(publicUrl: 'https://app.dev'));
}''',
    lines: [
      _CodeLine([
        _Token('import ', _kw, bold: true),
        _Token("'package:flint_dart/flint_dart.dart'", _str),
        _Token(';', _txt),
      ]),
      _CodeLine([
        _Token('import ', _kw, bold: true),
        _Token("'package:flint_mcp/flint_mcp.dart'", _str),
        _Token(';', _txt),
      ]),
      _CodeLine([]),
      _CodeLine([
        _Token('void ', _typ),
        _Token('mountMcp', _fn),
        _Token('(', _txt),
        _Token('Flint ', _typ, bold: true),
        _Token('app) {', _txt),
      ]),
      _CodeLine([
        _Token('  final ', _kw),
        _Token('mcp = ', _txt),
        _Token('McpServer', _typ, bold: true),
        _Token('(', _txt),
      ]),
      _CodeLine([
        _Token('    name: ', _txt),
        _Token("'my-flint-app'", _str),
        _Token(', version: ', _txt),
        _Token("'1.0.0'", _str),
        _Token(',', _txt),
      ]),
      _CodeLine([
        _Token('    authenticator: ', _txt),
        _Token('McpAuth', _typ),
        _Token('.', _txt),
        _Token('apiKey', _fn),
        _Token('(verifyApiKey),', _txt),
      ]),
      _CodeLine([
        _Token('  );', _txt),
      ]),
      _CodeLine([]),
      _CodeLine([
        _Token('  mcp.', _txt),
        _Token('tool', _fn),
        _Token('(', _txt),
      ]),
      _CodeLine([
        _Token('    name: ', _txt),
        _Token("'list_projects'", _str),
        _Token(',', _txt),
      ]),
      _CodeLine([
        _Token('    requiredScopes: ', _txt),
        _Token('const ', _kw),
        _Token('[', _txt),
        _Token("'projects:read'", _str),
        _Token('],', _txt),
      ]),
      _CodeLine([
        _Token('    handler: (ctx, args) ', _txt),
        _Token('async ', _kw, bold: true),
        _Token('{', _txt),
      ]),
      _CodeLine([
        _Token('      final ', _kw),
        _Token('rows = ', _txt),
        _Token('await ', _kw),
        _Token('Project', _typ, bold: true),
        _Token('().', _txt),
        _Token('all', _fn),
        _Token('();', _txt),
      ]),
      _CodeLine([
        _Token('      return ', _kw, bold: true),
        _Token('McpToolResult', _typ),
        _Token('.', _txt),
        _Token('json', _fn),
        _Token('({', _txt),
        _Token("'projects'", _str),
        _Token(': rows});', _txt),
      ]),
      _CodeLine([
        _Token('    },', _txt),
      ]),
      _CodeLine([
        _Token('  );', _txt),
      ]),
      _CodeLine([]),
      _CodeLine([
        _Token('  app.', _txt),
        _Token('mountMcp', _fn),
        _Token('(mcp, oauth: ', _txt),
        _Token('McpOAuthConfig', _typ),
        _Token('(publicUrl: ', _txt),
        _Token("'https://app.dev'", _str),
        _Token('));', _txt),
      ]),
      _CodeLine([
        _Token('}', _txt),
      ]),
    ],
  ),
];
