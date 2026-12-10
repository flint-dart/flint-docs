import 'package:flint_dart/ui.dart';

class FinalCta extends Component {
  @override
  View build() {
    return Container(
      dartStyle: DartStyle(
        width: SizeValue.percent(100),
        maxWidth: SizeValue.percent(100),
        minWidth: 0,
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 56),
        md: const DartStyle(
            padding: EdgeInsets.symmetric(horizontal: 36, vertical: 72)),
        lg: const DartStyle(
            padding: EdgeInsets.symmetric(horizontal: 56, vertical: 80)),
        xl: const DartStyle(
            padding: EdgeInsets.symmetric(horizontal: 80, vertical: 96)),
        borderTop: Border(color: ThemeToken.color('line'), width: 1),
        background: Background.layers([
          Gradient.radialCircle(
            at: const GradientPosition.percent(50, 50),
            stops: const [
              GradientStop(Color.rgba(16, 185, 129, 0.15), 0),
              GradientStop(Colors.transparent, 60),
            ],
          ),
          ThemeToken.color('bg'),
        ]),
      ),
      children: [
        Container(
          dartStyle: DartStyle(
            maxWidth: 820,
            width: SizeValue.percent(100),
            minWidth: 0,
            margin: const EdgeInsets.symmetric(horizontal: SizeValue.auto),
            padding: const EdgeInsets.all(22),
            radius: 20,
            border: Border.all(color: const Color('#10b981')),
            background: ThemeToken.color('panel'),
            shadow: Shadow(
              y: 20,
              blur: 50,
              spread: -15,
              color: Color.rgba(16, 185, 129, 0.2),
            ),
            display: Display.flex,
            flexDirection: FlexDirection.column,
            alignItems: AlignItems.center,
            textAlign: TextAlign.center,
            gap: 18,
            sm: const DartStyle(padding: EdgeInsets.all(36)),
          ),
          children: [
            Container(
              dartStyle: DartStyle(
                width: 48,
                height: 48,
                radius: 12,
                background: Color.rgba(16, 185, 129, 0.15),
                color: Color('#10b981'),
                display: Display.grid,
                alignItems: AlignItems.center,
                justifyContent: JustifyContent.center,
              ),
              child: Icon(Icons.rocket, size: 24),
            ),
            Text.h2(
              'Start Building with Flint Dart Today',
              dartStyle: DartStyle(
                margin: const EdgeInsets.all(0),
                fontSize: 28,
                fontWeight: 900,
                lineHeight: 1.18,
                color: ThemeToken.color('text'),
                md: const DartStyle(fontSize: 32),
              ),
            ),
            Text.p(
              'Install the Flint CLI, launch full-stack Dart apps with Web UI, and connect Flint MCP, Client SDK, and Flint AI.',
              dartStyle: DartStyle(
                margin: const EdgeInsets.all(0),
                fontSize: 16,
                lineHeight: 1.6,
                color: ThemeToken.color('muted'),
                maxWidth: 600,
              ),
            ),
            Wrap(
              gap: 12,
              dartStyle: const DartStyle(
                width: SizeValue.percent(100),
                margin: EdgeInsets.only(top: 8),
                justifyContent: JustifyContent.center,
              ),
              children: [
                Link(
                  href: '/fullstack',
                  tone: Tone.primary,
                  dartStyle: const DartStyle(
                    display: Display.inlineFlex,
                    alignItems: AlignItems.center,
                    gap: 8,
                    minHeight: 46,
                    width: SizeValue.percent(100),
                    justifyContent: JustifyContent.center,
                    padding: EdgeInsets.symmetric(horizontal: 24, vertical: 12),
                    radius: 8,
                    fontSize: 15,
                    fontWeight: 900,
                    sm: DartStyle(width: SizeValue.auto),
                  ),
                  children: [
                    Text.span('Full-Stack Web'),
                    Icon(Icons.arrowRight, size: 18),
                  ],
                ),
                Link(
                  href: '/mcp',
                  child: 'Flint MCP',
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
                ),
                Link(
                  href: '/client',
                  child: 'Client SDK',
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
                ),
                Link(
                  href: '/ai',
                  child: 'AI Engine',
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
                ),
              ],
            ),
          ],
        ),
      ],
    );
  }
}
