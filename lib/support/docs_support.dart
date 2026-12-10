import 'dart:convert';
import 'dart:io';

import 'package:flint_dart/flint_dart.dart';
import 'package:flint_dart/helper.dart';
import 'package:flint_docs/models/blog_post_model.dart';
import 'package:flint_docs/models/showcase_project_model.dart';
import 'package:flint_docs/support/product_versions.dart';

class DocsSupport {
  static const String browserEntrypoint =
      '/assets/js/flint-ui/main.dart.js?v=20260526';
  static const String siteName = 'Flint Dart Docs';

  static const List<String> guideTopics = [
    'flint-story',
    'flint-vs-jaspr',
    'introduction',
    'getting-started',
    'installation',
    'create-run',
    'cli',
    'project-structure',
    'building-a-feature',
    'common-patterns',
    'testing',
    'routing',
    'route-params',
    'query-params',
    'request-response',
    'request-body',
    'file-uploads',
    'route-groups',
    'middleware',
    'validation',
    'authentication',
    'sessions',
    'sessions-and-cookies',
    'security',
    'security-and-utilities',
    'errors',
    'helpers',
    'models',
    'models-and-database',
    'database',
    'database-api',
    'orm',
    'orm-query',
    'orm-relations',
    'table-sync',
    'seeders',
    'cache',
    'storage',
    'build-and-rendering',
    'frontend-ui',
    'ui-widgets',
    'views',
    'templates',
    'theme-mode',
    'websockets',
    'jobs-and-workers',
    'isolate',
    'isolate-tasks',
    'logging',
    'architecture',
    'mail',
    'ai',
    'swagger-docs',
    'swagger-and-api-docs',
    'deployment',
    'plesk',
  ];

  static const List<String> apiTopics = [
    'flint-class',
    'request',
    'response',
    'router',
    'middleware',
    'model',
    'query-builder',
    'migration',
    'schema',
    'auth',
    'guards',
    'providers',
    'components',
    'layout',
    'forms',
    'cache',
    'session',
    'storage',
    'mail',
    'validation',
  ];

  Future<Response> renderGettingStartedTopic(
    Request req,
    Response res,
    String topic,
  ) async {
    if (!guideTopics.contains(topic)) {
      return res.status(404).send('Topic not found');
    }
    final topicIndex = guideTopics.indexOf(topic);
    final previousTopicSlug =
        topicIndex > 0 ? guideTopics[topicIndex - 1] : null;
    final nextTopicSlug = topicIndex >= 0 && topicIndex < guideTopics.length - 1
        ? guideTopics[topicIndex + 1]
        : null;
    final previousGuideTitle = previousTopicSlug != null
        ? topicHeading(previousTopicSlug).trim()
        : null;
    final nextGuideTitle =
        nextTopicSlug != null ? topicHeading(nextTopicSlug).trim() : null;
    final hasPreviousGuide = previousTopicSlug != null &&
        previousGuideTitle != null &&
        previousGuideTitle.isNotEmpty;
    final hasNextGuide = nextTopicSlug != null &&
        nextGuideTitle != null &&
        nextGuideTitle.isNotEmpty;
    final heading = topicHeading(topic);
    final contentTopic = guideContentTopic(topic);
    final contentHtml = await readMarkdownContent(
      'lib/content/fullstack/guides/$contentTopic.md',
    );
    return res.page(
      'Guides',
      title: '$heading Guide - Flint Dart',
      meta: pageMeta(
        title: '$heading Guide - Flint Dart',
        description:
            'Learn $heading in Flint Dart with clear explanations and Dart examples.',
        canonicalPath: '/fullstack/guides/$topic',
      ),
      props: {
        ...await baseData(req),
        'activePillar': 'fullstack',
        'showGuideMenu': true,
        'initialSection': topic,
        'contentHtml': contentHtml,
        'previousGuideTitle': hasPreviousGuide ? previousGuideTitle : null,
        'previousGuideUrl':
            hasPreviousGuide ? '/fullstack/guides/$previousTopicSlug' : null,
        'nextGuideTitle': hasNextGuide ? nextGuideTitle : null,
        'nextGuideUrl':
            hasNextGuide ? '/fullstack/guides/$nextTopicSlug' : null,
      },
    );
  }

  Future<Response> renderApiTopic(
    Request req,
    Response res,
    String topic,
  ) async {
    final cleanTopic = topic.startsWith('api-') ? topic.substring(4) : topic;
    if (!apiTopics.contains(cleanTopic)) {
      return res.status(404).send('Topic not found');
    }
    final heading = topicHeading(cleanTopic);
    final topicIndex = apiTopics.indexOf(cleanTopic);
    final previousTopicSlug = topicIndex > 0 ? apiTopics[topicIndex - 1] : null;
    final nextTopicSlug = topicIndex >= 0 && topicIndex < apiTopics.length - 1
        ? apiTopics[topicIndex + 1]
        : null;
    final previousApiTitle = previousTopicSlug != null
        ? topicHeading(previousTopicSlug).trim()
        : null;
    final nextApiTitle =
        nextTopicSlug != null ? topicHeading(nextTopicSlug).trim() : null;
    final contentHtml = await readMarkdownContent(
      'lib/content/fullstack/api/api-$cleanTopic.md',
    );
    return res.page(
      'Api',
      title: '$heading API - Flint Dart',
      meta: pageMeta(
        title: '$heading API - Flint Dart',
        description: 'Reference for the $heading API in Flint Dart.',
        canonicalPath:
            topic == 'flint-class' ? '/fullstack/api' : '/fullstack/api/$topic',
      ),
      props: {
        ...await baseData(req),
        'activePillar': 'fullstack',
        'showApiMenu': true,
        'initialSection': topic,
        'contentHtml': contentHtml,
        'previousApiTitle': previousApiTitle,
        'previousApiUrl': previousTopicSlug != null
            ? '/fullstack/api/$previousTopicSlug'
            : null,
        'nextApiTitle': nextApiTitle,
        'nextApiUrl':
            nextTopicSlug != null ? '/fullstack/api/$nextTopicSlug' : null,
      },
    );
  }

  String topicHeading(String slug) {
    return slug
        .split('-')
        .where((part) => part.isNotEmpty)
        .map((part) => '${part[0].toUpperCase()}${part.substring(1)}')
        .join(' ');
  }

  String guideContentTopic(String slug) {
    return switch (slug) {
      'route-params' ||
      'query-params' ||
      'request-response' ||
      'request-body' ||
      'file-uploads' =>
        'routing',
      'orm' || 'orm-query' || 'orm-relations' => 'models',
      _ => slug,
    };
  }

  Future<String> loadFrameworkChangelog() async {
    final candidates = <String>[
      'docs/FLINT_DART_CHANGELOG.md',
      '../flint_dart/CHANGELOG.md',
      'flint_dart/CHANGELOG.md',
      'CHANGELOG.md',
    ];

    for (final filePath in candidates) {
      final file = File(filePath);
      if (await file.exists()) {
        return await file.readAsString();
      }
    }

    return '# Changelog not found\n\nUnable to locate `flint_dart/CHANGELOG.md`.';
  }

  List<Map<String, String>> parseChangelogEntries(String markdown) {
    final lines = markdown.replaceAll('\r\n', '\n').split('\n');
    final entries = <Map<String, String>>[];
    final buffer = <String>[];
    String? currentVersion;

    void flush() {
      final version = currentVersion;
      if (version == null) return;
      final content = buffer.join('\n').trim();
      entries.add({
        'version': version,
        'content': content.isEmpty ? 'No details provided.' : content,
      });
      buffer.clear();
    }

    for (final rawLine in lines) {
      final line = rawLine.trimRight();
      final version = extractVersion(line);
      if (version != null) {
        flush();
        currentVersion = version;

        final headerDetails = extractHeaderDetails(line, version);
        if (headerDetails.isNotEmpty) {
          buffer.add(headerDetails);
        }
        continue;
      }

      if (currentVersion == null) continue;
      final cleaned = cleanChangelogLine(line);
      if (cleaned.isEmpty && buffer.isNotEmpty && buffer.last.isEmpty) continue;
      buffer.add(cleaned);
    }

    flush();
    return entries;
  }

  String? extractVersion(String line) {
    if (RegExp(r'^##+\s+Unreleased\s*$', caseSensitive: false).hasMatch(line)) {
      return 'Unreleased';
    }

    final bracketMatch =
        RegExp(r'\[(\d+\.\d+\.\d+(?:\+\d+)?)\]').firstMatch(line);
    if (bracketMatch != null) return bracketMatch.group(1);

    final plainHeaderMatch =
        RegExp(r'^#+\s*(\d+\.\d+\.\d+(?:\+\d+)?)\b').firstMatch(line);
    if (plainHeaderMatch != null) return plainHeaderMatch.group(1);

    final versionTextMatch =
        RegExp(r'Version\s+(\d+\.\d+\.\d+(?:\+\d+)?)', caseSensitive: false)
            .firstMatch(line);
    if (versionTextMatch != null) return versionTextMatch.group(1);

    return null;
  }

  String extractHeaderDetails(String line, String version) {
    if (version == 'Unreleased') return '';

    String cleaned = line;
    final escapedVersion = RegExp.escape(version);
    final bracketMatch = RegExp('\\[$escapedVersion\\]').firstMatch(cleaned);
    if (bracketMatch != null) {
      cleaned = cleaned.substring(bracketMatch.end);
    } else {
      cleaned = cleaned
          .replaceAll(
            RegExp('^#+\\s*$escapedVersion\\b', caseSensitive: false),
            '',
          )
          .replaceAll(
            RegExp('Version\\s+$escapedVersion', caseSensitive: false),
            '',
          );
    }
    cleaned = cleaned.replaceAll(RegExp(r'^[\s#\-\–—:]+'), '').trim();
    return cleaned;
  }

  String cleanChangelogLine(String line) {
    return line
        .replaceAll(RegExp(r'^\s*---+\s*'), '')
        .replaceAll(RegExp(r'^```+\s*$'), '')
        .trimRight();
  }

  Future<List<Map<String, dynamic>>> fetchBlogPosts() async {
    final qb = QueryBuilder(table: 'blog_posts')
      ..orderBy('published_at', 'DESC');
    final rows = await qb.get();
    return rows.map(toBlogViewModel).toList();
  }

  Future<List<Map<String, dynamic>>> fetchQuestions() async {
    final qb = QueryBuilder(table: 'questions')
      ..orderBy('published_at', 'DESC');
    final rows = await qb.get();
    return rows.map(toQuestionViewModel).toList();
  }

  Future<List<Map<String, dynamic>>> fetchShowcaseProjects() async {
    final qb = QueryBuilder(table: 'showcase_projects')
      ..orderBy('published_at', 'DESC');
    final rows = await qb.get();
    return rows.map(toShowcaseViewModel).toList();
  }

  Future<List<Map<String, dynamic>>> fetchExampleProjects() async {
    try {
      if (DB.isConnected) {
        final qb = QueryBuilder(table: 'example_projects')
          ..orderBy('published_at', 'DESC');
        final rows = await qb.get();
        if (rows.isNotEmpty) {
          return rows.map(toExampleViewModel).toList();
        }
      }
    } catch (_) {
      // Fallback to default in-memory examples list
    }
    return defaultExampleProjects.map(toExampleViewModel).toList();
  }

  Future<List<Map<String, dynamic>>> fetchCommentsForPost(
      Map<String, dynamic> post,
      String? currentUserId,
      String? currentUserName,
      String? currentUserEmail) async {
    final postId = post['id']?.toString();
    if (postId == null) return [];
    final qb = QueryBuilder(table: 'comments')
      ..where('post_id', "=", postId)
      ..orderBy('published_at', 'ASC');
    final rows = await qb.get();
    return rows.map((row) {
      return {
        ...toCommentViewModel(row),
        'can_edit': canEditComment(
          row,
          currentUserId,
          currentUserName,
          currentUserEmail,
        ),
      };
    }).toList();
  }

  Future<List<Map<String, dynamic>>> fetchAnswersForQuestion(
      Map<String, dynamic> question,
      String? currentUserId,
      String? currentUserName,
      String? currentUserEmail) async {
    final questionId = question['id']?.toString();
    if (questionId == null) return [];
    final qb = QueryBuilder(table: 'answers')
      ..where('question_id', "=", questionId)
      ..orderBy('published_at', 'ASC');
    final rows = await qb.get();
    return rows.map((row) {
      final viewModel = toAnswerViewModel(row);
      final data = {
        ...viewModel,
        'can_edit': canEditAnswer(
          row,
          currentUserId,
          currentUserName,
          currentUserEmail,
        ),
      };

      return data;
    }).toList();
  }

  Map<String, dynamic> toBlogViewModel(Map<String, dynamic> row) {
    final publishedAt = row['published_at']?.toString() ?? '';
    final rawExcerpt = row['excerpt']?.toString() ?? '';
    final body = row['body']?.toString() ?? '';
    final cleanedExcerpt = excerptFromMarkdown(
      rawExcerpt.isNotEmpty ? rawExcerpt : body,
      maxLength: 160,
    );
    return {
      'id': row['id']?.toString(),
      'title': row['title']?.toString() ?? '',
      'slug': row['slug']?.toString() ?? '',
      'body': body,
      'tag': row['tag']?.toString() ?? '',
      'author': row['author']?.toString() ?? 'Flint Team',
      'published_at': publishedAt,
      'date': formatDate(publishedAt),
      'href': '/blog/${row['slug']}',
      'excerpt': cleanedExcerpt,
    };
  }

  Map<String, dynamic> toQuestionViewModel(Map<String, dynamic> row) {
    final publishedAt = row['published_at']?.toString() ?? '';
    final body = row['body']?.toString() ?? '';
    final safeBody = escapeHtml(body);
    final excerpt =
        safeBody.length > 140 ? '${safeBody.substring(0, 140)}...' : safeBody;
    return {
      'id': row['id']?.toString(),
      'title': row['title']?.toString() ?? '',
      'slug': row['slug']?.toString() ?? '',
      'tag': row['tag']?.toString() ?? '',
      'author': row['author']?.toString() ?? 'Community',
      'published_at': publishedAt,
      'date': formatDate(publishedAt),
      'href': '/questions/${row['slug']}',
      'body': safeBody,
      'excerpt': excerpt,
    };
  }

  Map<String, dynamic> toShowcaseViewModel(Map<String, dynamic> row) {
    final publishedAt = row['published_at']?.toString() ?? '';
    final description = row['description']?.toString() ?? '';
    final whatItDoes = row['what_it_does']?.toString() ?? '';
    final images = [
      row['image_1']?.toString() ?? '',
      row['image_2']?.toString() ?? '',
      row['image_3']?.toString() ?? '',
    ].where((url) => url.trim().isNotEmpty).toList();
    final links = <Map<String, String>>[];
    for (final index in [1, 2]) {
      final label = row['link_${index}_label']?.toString().trim() ?? '';
      final url = row['link_${index}_url']?.toString().trim() ?? '';
      if (url.isEmpty) continue;
      links.add({
        'label': label.isEmpty ? 'Open link' : label,
        'url': url,
      });
    }
    return {
      'id': row['id']?.toString(),
      'title': row['title']?.toString() ?? '',
      'slug': row['slug']?.toString() ?? '',
      'description': escapeHtml(description),
      'what_it_does': escapeHtml(whatItDoes),
      'built_with': row['built_with']?.toString() ?? '',
      'images': images,
      'links': links,
      'author': row['author']?.toString() ?? 'Flint developer',
      'published_at': publishedAt,
      'date': formatDate(publishedAt),
      'href': '/showcase/${row['slug']}',
      'excerpt': excerptFromMarkdown(
        '$description $whatItDoes',
        maxLength: 180,
      ),
    };
  }

  Map<String, dynamic> toExampleViewModel(Map<String, dynamic> row) {
    final publishedAt = row['published_at']?.toString() ?? '';
    final description = row['description']?.toString() ?? '';
    final whatItDoes = row['what_it_does']?.toString() ?? '';
    final rawFeatures = row['features']?.toString() ?? '';
    final featuresList = rawFeatures
        .split(',')
        .map((f) => f.trim())
        .where((f) => f.isNotEmpty)
        .toList();

    return {
      'id': row['id']?.toString() ?? '',
      'title': row['title']?.toString() ?? '',
      'slug': row['slug']?.toString() ?? '',
      'description': description,
      'what_it_does': whatItDoes,
      'category': row['category']?.toString() ?? 'Full-Stack Apps',
      'pillar': row['pillar']?.toString() ?? 'fullstack',
      'badge': row['badge']?.toString() ?? 'Official Example',
      'github_url': row['github_url']?.toString() ??
          'https://github.com/flint-dart/flint/tree/main/examples',
      'demo_url': row['demo_url']?.toString() ?? '',
      'clone_command': row['clone_command']?.toString() ??
          'flint create my_app --template=fullstack',
      'features': featuresList,
      'tech_stack': row['tech_stack']?.toString() ?? 'Flint Dart',
      'complexity': row['complexity']?.toString() ?? 'Production Ready',
      'author': row['author']?.toString() ?? 'Flint Core Team',
      'icon_name': row['icon_name']?.toString() ?? 'code',
      'accent_color': row['accent_color']?.toString() ?? '#10b981',
      'published_at': publishedAt,
      'date': formatDate(publishedAt),
    };
  }

  Map<String, dynamic> toAnswerViewModel(Map<String, dynamic> row) {
    final publishedAt = row['published_at']?.toString() ?? '';
    final body = row['body']?.toString() ?? '';
    return {
      'id': row['id']?.toString(),
      'question_id': row['question_id']?.toString(),
      'body': escapeHtml(body),
      'user_id': row['user_id']?.toString(),
      'author': row['author']?.toString() ?? 'Community',
      'published_at': publishedAt,
      'date': formatDate(publishedAt),
    };
  }

  Map<String, dynamic> toCommentViewModel(Map<String, dynamic> row) {
    final publishedAt = row['published_at']?.toString() ?? '';
    final body = row['body']?.toString() ?? '';
    return {
      'id': row['id']?.toString(),
      'post_id': row['post_id']?.toString(),
      'body': escapeHtml(body),
      'user_id': row['user_id']?.toString(),
      'author': row['author']?.toString() ?? 'Community',
      'published_at': publishedAt,
      'date': formatDate(publishedAt),
    };
  }

  Future<String> uniqueBlogSlug(String title) async {
    final base = Str.slugify(title).trim();
    final root = base.isNotEmpty
        ? base
        : 'blog-${DateTime.now().millisecondsSinceEpoch}';

    var candidate = root;
    var suffix = 2;
    while (await BlogPost().firstWhere('slug', candidate) != null) {
      candidate = '$root-$suffix';
      suffix++;
    }
    return candidate;
  }

  Future<String> uniqueShowcaseSlug(String title) async {
    final base = Str.slugify(title).trim();
    final root = base.isNotEmpty
        ? base
        : 'build-${DateTime.now().millisecondsSinceEpoch}';

    var candidate = root;
    var suffix = 2;
    while (await ShowcaseProject().firstWhere('slug', candidate) != null) {
      candidate = '$root-$suffix';
      suffix++;
    }
    return candidate;
  }

  String showcaseImageUrl(Map<String, dynamic> project) {
    final images = project['images'];
    if (images is List && images.isNotEmpty) {
      final first = images.first?.toString();
      if (first != null && first.isNotEmpty) return first;
    }
    return defaultOgImageUrl();
  }

  Map<String, Object?> showcaseProjectStructuredData(
      Map<String, dynamic> project) {
    final links =
        project['links'] is List ? project['links'] as List : const [];
    return {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      'name': project['title']?.toString() ?? 'Flint build',
      'description': project['excerpt']?.toString() ?? '',
      'applicationCategory': 'DeveloperApplication',
      'operatingSystem': 'Web',
      'image': showcaseImageUrl(project),
      'url': absoluteUrl(project['href']?.toString() ?? '/showcase'),
      'author': {
        '@type': 'Person',
        'name': project['author']?.toString() ?? 'Flint developer',
      },
      if (links.isNotEmpty)
        'sameAs': links
            .whereType<Map>()
            .map((link) => link['url']?.toString())
            .where((url) => url != null && url.isNotEmpty)
            .toList(),
    };
  }

  Map<String, Object?> showcaseCollectionStructuredData(
      List<Map<String, dynamic>> projects) {
    return {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      'name': 'Built with Flint',
      'description':
          'Community apps and fullstack products built with Flint Dart and Flint UI.',
      'url': absoluteUrl('/showcase'),
      'mainEntity': {
        '@type': 'ItemList',
        'itemListElement': [
          for (var i = 0; i < projects.length; i++)
            {
              '@type': 'ListItem',
              'position': i + 1,
              'url': absoluteUrl(projects[i]['href']?.toString() ?? ''),
              'name': projects[i]['title']?.toString() ?? 'Flint build',
            }
        ],
      },
    };
  }

  String excerptFromMarkdown(String source, {int maxLength = 160}) {
    final plain = stripMarkdown(source).replaceAll(RegExp(r'\s+'), ' ').trim();
    if (plain.isEmpty) return '';
    if (plain.length <= maxLength) return plain;
    return '${plain.substring(0, maxLength).trimRight()}...';
  }

  String stripMarkdown(String source) {
    if (source.isEmpty) return '';
    var text = source.replaceAll('\r\n', '\n');
    text = text.replaceAll(RegExp(r'```[\s\S]*?```'), ' ');
    text = text.replaceAll(RegExp(r'`([^`]*)`'), r'$1');
    text = text.replaceAll(RegExp(r'!\[([^\]]*)\]\([^)]+\)'), r'$1');
    text = text.replaceAll(RegExp(r'\[([^\]]+)\]\([^)]+\)'), r'$1');
    text = text.replaceAll(RegExp(r'^\s{0,3}#{1,6}\s*', multiLine: true), '');
    text = text.replaceAll(RegExp(r'^\s*>\s?', multiLine: true), '');
    text = text.replaceAll(RegExp(r'^\s*[-*+]\s+', multiLine: true), '');
    text = text.replaceAll(RegExp(r'^\s*\d+\.\s+', multiLine: true), '');
    text = text.replaceAll(RegExp(r'(\*\*|__|\*|_)'), '');
    text = text.replaceAll(RegExp(r'~~'), '');
    return text;
  }

  String absoluteUrl(String pathOrUrl) {
    final trimmed = pathOrUrl.trim();
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      return trimmed;
    }

    final base = FlintEnv.get('APP_URL', 'https://flintdart.dev').trim();
    final normalizedBase =
        base.endsWith('/') ? base.substring(0, base.length - 1) : base;
    final normalizedPath = trimmed.startsWith('/') ? trimmed : '/$trimmed';
    return '$normalizedBase$normalizedPath';
  }

  String defaultOgImageUrl() {
    return absoluteUrl('/assets/images/logo-icon.png?v=20260212');
  }

  String jsonForHtmlScript(Map<String, dynamic> value) {
    return jsonEncode(value).replaceAll('</script>', r'<\/script>');
  }

  Response renderContentPage(Response res, Map<String, dynamic> props) {
    return res.page(
      'Content',
      title: props['title']?.toString() ?? 'Flint Dart',
      meta: metaFromProps(props),
      props: props,
    );
  }

  FlintPageMeta pageMeta({
    required String title,
    String? description,
    String? canonicalPath,
    String? imageUrl,
    String type = 'website',
    String twitterCard = 'summary_large_image',
    Map<String, String> meta = const {},
    Map<String, String> openGraph = const {},
    Map<String, String> twitter = const {},
    Map<String, Object?>? structuredData,
  }) {
    return FlintPageMeta(
      title: title,
      description: description,
      canonicalUrl: canonicalPath == null ? null : absoluteUrl(canonicalPath),
      imageUrl: imageUrl ?? defaultOgImageUrl(),
      type: type,
      siteName: siteName,
      twitterCard: twitterCard,
      meta: meta,
      openGraph: openGraph,
      twitter: twitter,
      structuredData: structuredData,
    );
  }

  FlintPageMeta metaFromProps(Map<String, dynamic> props) {
    final title = props['title']?.toString() ?? 'Flint Dart';
    final canonical = props['canonicalUrl']?.toString();
    return FlintPageMeta(
      title: title,
      description: props['description']?.toString(),
      canonicalUrl: canonical == null || canonical.isEmpty
          ? null
          : absoluteUrl(canonical),
      imageUrl: props['ogImageUrl']?.toString() ?? defaultOgImageUrl(),
      type: props['ogType']?.toString() ?? 'website',
      siteName: siteName,
      twitterCard: props['twitterCard']?.toString() ?? 'summary_large_image',
    );
  }

  Future<String> readMarkdownContent(String path) async {
    final candidates = <String>[
      path,
      path.replaceFirst('lib/content/guides/', 'lib/content/fullstack/guides/'),
      path.replaceFirst('lib/content/api/', 'lib/content/fullstack/api/'),
      path.replaceFirst('lib/content/pages/fullstack.md',
          'lib/content/fullstack/overview.md'),
      path.replaceFirst(
          'lib/content/pages/hardware.md', 'lib/content/hardware/overview.md'),
      path.replaceFirst(
          'lib/content/pages/ai.md', 'lib/content/ai/overview.md'),
      path.replaceFirst(
          'lib/content/pages/client.md', 'lib/content/client/overview.md'),
      path.replaceFirst(
          'lib/content/pages/dart.md', 'lib/content/dart/overview.md'),
    ];

    for (final candidate in candidates) {
      final file = File(candidate);
      if (await file.exists()) {
        return renderMarkdownToHtml(await file.readAsString());
      }
    }
    return '';
  }

  String blogIndexHtml(
    List<Map<String, dynamic>> posts, {
    required bool canWriteBlog,
  }) {
    final out = StringBuffer()
      ..writeln('<section class="content-section">')
      ..writeln('<div class="content-hero">')
      ..writeln('<p class="eyebrow">Blog</p>')
      ..writeln('<h1>Latest from the Flint team</h1>')
      ..writeln(
          '<p>Product releases, deep dives, and best practices from the community.</p>')
      ..writeln(canWriteBlog
          ? '<p><a class="button primary" href="/blog/create">Create Blog Post</a></p>'
          : '<p><a class="button" href="/questions/ask">Sign in to Create Blog Post</a></p>')
      ..writeln('</div>')
      ..writeln('<div class="card-grid">');
    for (final post in posts) {
      out
        ..writeln('<article class="content-card">')
        ..writeln(
            '<p class="eyebrow">${htmlEscape(post['tag'])} · ${htmlEscape(post['date'])}</p>')
        ..writeln('<h2>${htmlEscape(post['title'])}</h2>')
        ..writeln('<p>${htmlEscape(post['excerpt'])}</p>')
        ..writeln('<p class="muted">By ${htmlEscape(post['author'])}</p>')
        ..writeln('<p><a href="${attrEscape(post['href'])}">Read more</a></p>')
        ..writeln('</article>');
    }
    out
      ..writeln('</div>')
      ..writeln('</section>');
    return out.toString();
  }

  String blogWriteHtml() {
    return '''
<section class="content-section narrow">
  <div class="content-hero">
    <p class="eyebrow">Blog · New Post</p>
    <h1>Write a Blog Post</h1>
    <p>Share updates, guides, and best practices with the Flint community.</p>
  </div>
  <form class="content-form" method="post" action="/blog/create">
    <label>Title<input name="title" type="text" required placeholder="Clear, descriptive title"></label>
    <label>Tag<input name="tag" type="text" required placeholder="Release, Guide, Performance..."></label>
    <label>Body<textarea name="body" rows="12" required placeholder="Write the full post..."></textarea></label>
    <button type="submit">Publish Post</button>
  </form>
</section>
''';
  }

  String blogShowHtml(
    Map<String, dynamic> post,
    String postBodyHtml,
    List<Map<String, dynamic>> comments, {
    required bool isAuthenticated,
  }) {
    final out = StringBuffer()
      ..writeln('<section class="content-section narrow">')
      ..writeln('<article class="content-card">')
      ..writeln(
          '<p class="eyebrow">${htmlEscape(post['tag'])} · ${htmlEscape(post['date'])}</p>')
      ..writeln('<h1>${htmlEscape(post['title'])}</h1>')
      ..writeln('<p class="muted">By ${htmlEscape(post['author'])}</p>')
      ..writeln('<div class="markdown-body">$postBodyHtml</div>')
      ..writeln('<p><a href="/blog">Back to blog</a></p>')
      ..writeln('</article>')
      ..writeln('<section id="comments" class="content-card">')
      ..writeln('<h2>Comments</h2>');
    if (comments.isEmpty) {
      out.writeln('<p>No comments yet. Start the conversation.</p>');
    }
    for (final comment in comments) {
      out
        ..writeln('<article class="sub-card">')
        ..writeln(
            '<p class="eyebrow">${htmlEscape(comment['author'] ?? 'Anonymous')} · ${htmlEscape(comment['date'])}</p>')
        ..writeln('<p>${htmlEscape(comment['body'])}</p>')
        ..writeln('</article>');
    }
    out.writeln('</section>');
    if (isAuthenticated) {
      out
        ..writeln(
            '<form class="content-form" method="post" action="/blog/${attrEscape(post['slug'])}/comments">')
        ..writeln('<h2>Add a Comment</h2>')
        ..writeln(
            '<label>Comment<textarea name="body" rows="5" required></textarea></label>')
        ..writeln('<button type="submit">Submit Comment</button>')
        ..writeln('</form>');
    } else {
      out.writeln('<div class="content-card"><p>Sign in to comment.</p></div>');
    }
    out.writeln('</section>');
    return out.toString();
  }

  String questionsIndexHtml(List<Map<String, dynamic>> questions) {
    final out = StringBuffer()
      ..writeln('<section class="content-section">')
      ..writeln('<div class="content-hero">')
      ..writeln('<p class="eyebrow sky">Questions</p>')
      ..writeln('<h1>Ask and answer Flint questions</h1>')
      ..writeln('<p>Searchable questions with clean permalinks for SEO.</p>')
      ..writeln(
          '<p><a class="button primary" href="/questions/ask">Ask a Question</a></p>')
      ..writeln('</div>')
      ..writeln('<div class="card-grid">');
    for (final question in questions) {
      out
        ..writeln('<article class="content-card">')
        ..writeln(
            '<p class="eyebrow sky">${htmlEscape(question['tag'])} · ${htmlEscape(question['date'])}</p>')
        ..writeln('<h2>${htmlEscape(question['title'])}</h2>')
        ..writeln('<p>${htmlEscape(question['excerpt'])}</p>')
        ..writeln('<p class="muted">By ${htmlEscape(question['author'])}</p>')
        ..writeln(
            '<p><a href="${attrEscape(question['href'])}">Read more</a></p>')
        ..writeln('</article>');
    }
    out
      ..writeln('</div>')
      ..writeln('</section>');
    return out.toString();
  }

  String questionAskHtml({required bool isAuthenticated}) {
    final button = isAuthenticated
        ? '<button type="submit">Submit Question</button>'
        : '<p class="muted">You need to sign in to post a question.</p>';
    return '''
<section class="content-section narrow">
  <div class="content-hero">
    <p class="eyebrow sky">Ask · New Question</p>
    <h1>Ask a Question</h1>
    <p>Share a clear title and details so others can help.</p>
  </div>
  <form class="content-form" method="post" action="/questions/ask">
    <label>Title<input name="title" type="text" required placeholder="Short, specific title"></label>
    <label>Tag<input name="tag" type="text" required placeholder="Routing, Database, Auth..."></label>
    <label>Question<textarea name="body" rows="8" required placeholder="Describe the issue, expected behavior, and what you've tried..."></textarea></label>
    $button
  </form>
</section>
''';
  }

  String questionShowHtml(
    Map<String, dynamic> question,
    List<Map<String, dynamic>> answers, {
    required bool isAuthenticated,
    required bool canAnswer,
  }) {
    final out = StringBuffer()
      ..writeln('<section class="content-section narrow">')
      ..writeln('<article class="content-card">')
      ..writeln(
          '<p class="eyebrow sky">${htmlEscape(question['tag'])} · ${htmlEscape(question['date'])}</p>')
      ..writeln('<h1>${htmlEscape(question['title'])}</h1>')
      ..writeln('<p class="muted">By ${htmlEscape(question['author'])}</p>')
      ..writeln(
          '<div class="markdown-body">${renderMarkdownToHtml(question['body']?.toString() ?? '')}</div>')
      ..writeln('</article>')
      ..writeln('<section id="answers" class="content-card">')
      ..writeln('<h2>Answers</h2>');
    if (answers.isEmpty) {
      out.writeln('<p>No answers yet.</p>');
    }
    for (final answer in answers) {
      out
        ..writeln('<article class="sub-card">')
        ..writeln(
            '<p class="eyebrow sky">${htmlEscape(answer['author'] ?? 'Anonymous')} · ${htmlEscape(answer['date'])}</p>')
        ..writeln(
            '<div class="markdown-body">${renderMarkdownToHtml(answer['body']?.toString() ?? '')}</div>')
        ..writeln('</article>');
    }
    out.writeln('</section>');
    if (isAuthenticated && canAnswer) {
      out
        ..writeln(
            '<form class="content-form" method="post" action="/questions/${attrEscape(question['slug'])}/answers">')
        ..writeln('<h2>Add an Answer</h2>')
        ..writeln(
            '<label>Answer<textarea name="body" rows="6" required></textarea></label>')
        ..writeln('<button type="submit">Submit Answer</button>')
        ..writeln('</form>');
    }
    out.writeln('</section>');
    return out.toString();
  }

  String htmlEscape(Object? value) {
    return const HtmlEscape().convert(value?.toString() ?? '');
  }

  String attrEscape(Object? value) {
    return const HtmlEscape(HtmlEscapeMode.attribute)
        .convert(value?.toString() ?? '');
  }

  String renderMarkdownToHtml(String source) {
    if (source.trim().isEmpty) return '';

    final lines = source.replaceAll('\r\n', '\n').split('\n');
    final out = StringBuffer();
    final paragraph = <String>[];
    final listItems = <String>[];
    String? listType; // 'ul' | 'ol'
    var inCodeBlock = false;
    var codeLang = '';
    final codeLines = <String>[];

    void flushParagraph() {
      if (paragraph.isEmpty) return;
      final text = paragraph.join(' ').trim();
      if (text.isNotEmpty) {
        out.writeln('<p>${renderInlineMarkdown(text)}</p>');
      }
      paragraph.clear();
    }

    void flushList() {
      if (listItems.isEmpty || listType == null) return;
      out.writeln('<$listType>');
      for (final item in listItems) {
        out.writeln('<li>${renderInlineMarkdown(item)}</li>');
      }
      out.writeln('</$listType>');
      listItems.clear();
      listType = null;
    }

    void flushCodeBlock() {
      if (!inCodeBlock) return;
      out.writeln(renderCodeBlockHtml(codeLines.join('\n'), codeLang));
      inCodeBlock = false;
      codeLang = '';
      codeLines.clear();
    }

    for (final rawLine in lines) {
      final line = rawLine.replaceAll('\t', '  ');
      final trimmed = line.trimRight();

      if (trimmed.trimLeft().startsWith('```')) {
        flushParagraph();
        flushList();
        if (inCodeBlock) {
          flushCodeBlock();
        } else {
          inCodeBlock = true;
          codeLang = trimmed.trim().substring(3).trim();
          codeLines.clear();
        }
        continue;
      }

      if (inCodeBlock) {
        codeLines.add(rawLine);
        continue;
      }

      final pure = trimmed.trim();
      if (pure.isEmpty) {
        flushParagraph();
        flushList();
        continue;
      }

      if (isRawHtmlLine(pure)) {
        flushParagraph();
        flushList();
        out.writeln(trimmed);
        continue;
      }

      final heading = RegExp(r'^(#{1,6})\s+(.+)$').firstMatch(pure);
      if (heading != null) {
        flushParagraph();
        flushList();
        final level = heading.group(1)!.length;
        final text = heading.group(2)!.trim();
        out.writeln('<h$level>${renderInlineMarkdown(text)}</h$level>');
        continue;
      }

      final ulMatch = RegExp(r'^[-*+]\s+(.+)$').firstMatch(pure);
      final olMatch = RegExp(r'^(\d+)\.\s+(.+)$').firstMatch(pure);
      if (ulMatch != null || olMatch != null) {
        flushParagraph();
        final nextType = ulMatch != null ? 'ul' : 'ol';
        if (listType != null && listType != nextType) {
          flushList();
        }
        listType = nextType;
        listItems.add((ulMatch?.group(1) ?? olMatch!.group(2)!).trim());
        continue;
      }

      if (listType != null) {
        // Continuation line for previous list item.
        listItems[listItems.length - 1] =
            '${listItems.last} ${pure.trimLeft()}'.trim();
        continue;
      }

      final blockquote = RegExp(r'^>\s?(.*)$').firstMatch(pure);
      if (blockquote != null) {
        flushParagraph();
        flushList();
        out.writeln(
            '<blockquote><p>${renderInlineMarkdown(blockquote.group(1)!.trim())}</p></blockquote>');
        continue;
      }

      paragraph.add(pure);
    }

    flushParagraph();
    flushList();
    flushCodeBlock();

    return out.toString();
  }

  bool isRawHtmlLine(String line) {
    final trimmed = line.trim();
    return trimmed.startsWith('<') && trimmed.endsWith('>');
  }

  String renderCodeBlockHtml(String source, String language) {
    final safeLanguage = language.trim().isEmpty ? 'code' : language.trim();
    final languageClass = language.trim().isEmpty
        ? ''
        : ' language-${escapeHtmlAttribute(language.trim())}';
    final code = escapeHtml(source);
    return '''
<div class="code-block" style="margin:24px 0;border:1px solid rgba(30,41,59,1);border-radius:12px;background:rgba(3,7,18,0.88);overflow:hidden;box-shadow:0 18px 45px rgba(2,6,23,0.24);">
  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 14px;border-bottom:1px solid rgba(30,41,59,0.85);background:linear-gradient(180deg,rgba(15,23,42,0.96),rgba(15,23,42,0.72));">
    <span style="font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:12px;font-weight:800;color:#cbd5e1;">CodeBlock</span>
    <span style="display:flex;align-items:center;gap:8px;">
      <span style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,'Liberation Mono',monospace;font-size:11px;font-weight:800;color:#a7f3d0;text-transform:uppercase;letter-spacing:0;">${escapeHtml(safeLanguage)}</span>
      <button type="button" onclick="var code=this.closest('.code-block').querySelector('code').innerText;if(navigator.clipboard){navigator.clipboard.writeText(code);}else{var el=document.createElement('textarea');el.value=code;document.body.appendChild(el);el.select();document.execCommand('copy');document.body.removeChild(el);}var old=this.textContent;this.textContent='Copied';setTimeout(()=>this.textContent=old,1200);" style="appearance:none;border:1px solid rgba(148,163,184,0.22);border-radius:8px;background:rgba(15,23,42,0.88);color:#cbd5e1;cursor:pointer;font-size:11px;font-weight:800;padding:5px 8px;">Copy</button>
    </span>
  </div>
  <pre style="margin:0;overflow-x:auto;padding:16px;background:rgba(2,6,23,0.92);"><code class="code-block__code$languageClass" style="display:block;white-space:pre;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,'Liberation Mono',monospace;font-size:13px;line-height:1.68;color:#dbeafe;">$code</code></pre>
</div>
''';
  }

  String renderInlineMarkdown(String text) {
    var html = escapeHtml(text);

    html = html.replaceAllMapped(RegExp(r'`([^`]+)`'), (m) {
      return '<code>${m.group(1)}</code>';
    });

    html = html.replaceAllMapped(
      RegExp(r'\[([^\]]+)\]\(((?:https?:\/\/|\/|#)[^\s)]+)\)'),
      (m) {
        final label = m.group(1)!;
        final href = escapeHtmlAttribute(m.group(2)!);
        return '<a href="$href" rel="noopener noreferrer">$label</a>';
      },
    );

    html = html.replaceAllMapped(RegExp(r'\*\*([^*]+)\*\*'), (m) {
      return '<strong>${m.group(1)}</strong>';
    });
    html = html.replaceAllMapped(RegExp(r'__([^_]+)__'), (m) {
      return '<strong>${m.group(1)}</strong>';
    });
    html = html.replaceAllMapped(RegExp(r'\*([^*\n]+)\*'), (m) {
      return '<em>${m.group(1)}</em>';
    });
    html = html.replaceAllMapped(RegExp(r'_([^_\n]+)_'), (m) {
      return '<em>${m.group(1)}</em>';
    });

    return html;
  }

  String formatDate(String iso) {
    if (iso.isEmpty) return '';
    final date = DateTime.tryParse(iso);
    if (date == null) return iso;
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec'
    ];
    final month = months[date.month - 1];
    return '$month ${date.day}, ${date.year}';
  }

  bool canEditAnswer(
    Map<String, dynamic> answer,
    String? userId,
    String? userName,
    String? userEmail,
  ) {
    final ownerId =
        answer['user_id']?.toString() ?? answer['userId']?.toString();
    if (ownerId != null && userId != null) {
      final normalizedOwner = ownerId.trim().toLowerCase();
      final normalizedUser = userId.trim().toLowerCase();
      if (normalizedOwner == normalizedUser) {
        return true;
      }
    }
    final author = answer['author']?.toString();
    if (author == null) return false;
    final normalizedAuthor = author.trim().toLowerCase();
    final normalizedName = userName?.trim().toLowerCase();
    final normalizedEmail = userEmail?.trim().toLowerCase();
    if (normalizedName != null &&
        (normalizedAuthor == normalizedName ||
            normalizedAuthor.contains(normalizedName))) {
      return true;
    }
    if (normalizedEmail != null &&
        (normalizedAuthor == normalizedEmail ||
            normalizedAuthor.contains(normalizedEmail))) {
      return true;
    }
    return false;
  }

  bool canEditComment(
    Map<String, dynamic> comment,
    String? userId,
    String? userName,
    String? userEmail,
  ) {
    return canEditAnswer(comment, userId, userName, userEmail);
  }

  String escapeHtml(String input) {
    return input
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
  }

  String escapeHtmlAttribute(String input) {
    return escapeHtml(input).replaceAll('`', '&#96;');
  }

  String xmlEscape(String input) {
    return input
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&apos;');
  }

  String buildRobotsTxt() {
    final sitemapUrl = absoluteUrl('/sitemap.xml');
    return '''
User-agent: *
Allow: /

# AI crawlers / search bots
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: Googlebot
Allow: /

Sitemap: $sitemapUrl
'''
        .trim();
  }

  Future<String> buildSitemapXml() async {
    final urls = await collectSitemapEntries();
    final buffer = StringBuffer();
    buffer.writeln('<?xml version="1.0" encoding="UTF-8"?>');
    buffer.writeln(
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    for (final entry in urls) {
      final loc = xmlEscape(entry['loc']!);
      final lastmod = entry['lastmod']?.trim() ?? '';
      final changefreq = entry['changefreq']?.trim() ?? '';
      final priority = entry['priority']?.trim() ?? '';
      buffer.writeln('  <url>');
      buffer.writeln('    <loc>$loc</loc>');
      if (lastmod.isNotEmpty) {
        buffer.writeln('    <lastmod>${xmlEscape(lastmod)}</lastmod>');
      }
      if (changefreq.isNotEmpty) {
        buffer.writeln('    <changefreq>${xmlEscape(changefreq)}</changefreq>');
      }
      if (priority.isNotEmpty) {
        buffer.writeln('    <priority>${xmlEscape(priority)}</priority>');
      }
      buffer.writeln('  </url>');
    }
    buffer.writeln('</urlset>');
    return buffer.toString();
  }

  Future<List<Map<String, String>>> collectSitemapEntries() async {
    final nowIso = DateTime.now().toUtc().toIso8601String();
    final entries = <Map<String, String>>[
      {
        'loc': absoluteUrl('/'),
        'changefreq': 'daily',
        'priority': '1.0',
        'lastmod': nowIso,
      },
      {
        'loc': absoluteUrl('/guides'),
        'changefreq': 'weekly',
        'priority': '0.9',
        'lastmod': nowIso,
      },
      {
        'loc': absoluteUrl('/ui'),
        'changefreq': 'weekly',
        'priority': '0.9',
        'lastmod': nowIso,
      },
      {
        'loc': absoluteUrl('/client'),
        'changefreq': 'weekly',
        'priority': '0.9',
        'lastmod': nowIso,
      },
      {
        'loc': absoluteUrl('/ai'),
        'changefreq': 'weekly',
        'priority': '0.9',
        'lastmod': nowIso,
      },
      {
        'loc': absoluteUrl('/mcp'),
        'changefreq': 'weekly',
        'priority': '0.9',
        'lastmod': nowIso,
      },
      {
        'loc': absoluteUrl('/dart'),
        'changefreq': 'weekly',
        'priority': '0.9',
        'lastmod': nowIso,
      },
      {
        'loc': absoluteUrl('/api'),
        'changefreq': 'weekly',
        'priority': '0.9',
        'lastmod': nowIso,
      },
      {
        'loc': absoluteUrl('/blog'),
        'changefreq': 'daily',
        'priority': '0.8',
        'lastmod': nowIso,
      },
      {
        'loc': absoluteUrl('/questions'),
        'changefreq': 'daily',
        'priority': '0.8',
        'lastmod': nowIso,
      },
      {
        'loc': absoluteUrl('/showcase'),
        'changefreq': 'daily',
        'priority': '0.8',
        'lastmod': nowIso,
      },
      {
        'loc': absoluteUrl('/examples'),
        'changefreq': 'weekly',
        'priority': '0.7',
        'lastmod': nowIso,
      },
      {
        'loc': absoluteUrl('/whats-new'),
        'changefreq': 'weekly',
        'priority': '0.7',
        'lastmod': nowIso,
      },
      {
        'loc': absoluteUrl('/changelog'),
        'changefreq': 'weekly',
        'priority': '0.7',
        'lastmod': nowIso,
      },
    ];

    for (final topic in guideTopics) {
      entries.add({
        'loc': absoluteUrl('/fullstack/guides/$topic'),
        'changefreq': 'monthly',
        'priority': '0.6',
        'lastmod': nowIso,
      });
    }

    for (final topic in apiTopics) {
      entries.add({
        'loc': absoluteUrl('/api/$topic'),
        'changefreq': 'monthly',
        'priority': '0.6',
        'lastmod': nowIso,
      });
    }

    if (DB.isConnected) {
      try {
        final posts = await fetchBlogPosts();
        for (final post in posts) {
          final href = post['href']?.toString();
          if (href == null || href.isEmpty) continue;
          entries.add({
            'loc': absoluteUrl(href),
            'changefreq': 'monthly',
            'priority': '0.7',
            'lastmod': sitemapDate(post['published_at']?.toString()) ?? nowIso,
          });
        }
      } catch (_) {}

      try {
        final questions = await fetchQuestions();
        for (final question in questions) {
          final href = question['href']?.toString();
          if (href == null || href.isEmpty) continue;
          entries.add({
            'loc': absoluteUrl(href),
            'changefreq': 'monthly',
            'priority': '0.6',
            'lastmod':
                sitemapDate(question['published_at']?.toString()) ?? nowIso,
          });
        }
      } catch (_) {}

      try {
        final projects = await fetchShowcaseProjects();
        for (final project in projects) {
          final href = project['href']?.toString();
          if (href == null || href.isEmpty) continue;
          entries.add({
            'loc': absoluteUrl(href),
            'changefreq': 'monthly',
            'priority': '0.7',
            'lastmod':
                sitemapDate(project['published_at']?.toString()) ?? nowIso,
          });
        }
      } catch (_) {}
    }

    final seen = <String>{};
    return entries.where((e) => seen.add(e['loc']!)).toList();
  }

  String? sitemapDate(String? iso) {
    if (iso == null || iso.trim().isEmpty) return null;
    final parsed = DateTime.tryParse(iso);
    return parsed?.toUtc().toIso8601String();
  }

  Future<String> buildLlmsTxt() async {
    final site = absoluteUrl('/');
    final sitemap = absoluteUrl('/sitemap.xml');
    final guides = absoluteUrl('/fullstack/guides');
    final ui = absoluteUrl('/ui');
    final client = absoluteUrl('/client');
    final mcp = absoluteUrl('/mcp');
    final ai = absoluteUrl('/ai');
    final dart = absoluteUrl('/dart');
    final api = absoluteUrl('/api');
    final blog = absoluteUrl('/blog');
    final questions = absoluteUrl('/questions');
    final showcase = absoluteUrl('/showcase');

    final posts = <Map<String, dynamic>>[];
    if (DB.isConnected) {
      try {
        posts.addAll((await fetchBlogPosts()).take(12));
      } catch (_) {}
    }
    final projects = <Map<String, dynamic>>[];
    if (DB.isConnected) {
      try {
        projects.addAll((await fetchShowcaseProjects()).take(12));
      } catch (_) {}
    }

    final lines = <String>[
      '# Flint Dart Docs',
      '',
      '> Official documentation, guides, API reference, blog posts, and Q&A content for Flint Dart.',
      '',
      '## Crawl & Index',
      '',
      '- Site: $site',
      '- Sitemap: $sitemap',
      '- Guides: $guides',
      '- Flint UI Guide: $ui',
      '- FlintClient Guide: $client',
      '- Flint MCP Guide: $mcp',
      '- Flint AI Guide: $ai',
      '- Dart Lessons: $dart',
      '- API Reference: $api',
      '- Blog: $blog',
      '- Questions: $questions',
      '- Built with Flint: $showcase',
      '',
      '## Recommended Sources',
      '',
      '- Start with the Getting Started guide and API reference for framework usage.',
      '- Use blog posts for architecture decisions, patterns, and release notes.',
      '- Use questions for community troubleshooting examples.',
      '- Use Built with Flint to discover real apps and products shipped with the framework.',
    ];

    lines.add('');
    lines.add('## Fullstack Guides');
    lines.add('');
    for (final topic in guideTopics) {
      lines.add(
          '- ${absoluteUrl('/fullstack/guides/$topic')} | ${topicHeading(topic)}');
    }

    if (posts.isNotEmpty) {
      lines.add('');
      lines.add('## Recent Blog Posts');
      lines.add('');
      for (final post in posts) {
        final title = post['title']?.toString() ?? 'Untitled';
        final href = post['href']?.toString() ?? '/blog';
        final excerpt = post['excerpt']?.toString() ?? '';
        lines.add('- ${absoluteUrl(href)} | $title');
        if (excerpt.isNotEmpty) {
          lines.add('  $excerpt');
        }
      }
    }

    if (projects.isNotEmpty) {
      lines.add('');
      lines.add('## Built with Flint');
      lines.add('');
      for (final project in projects) {
        final title = project['title']?.toString() ?? 'Untitled';
        final href = project['href']?.toString() ?? '/showcase';
        final excerpt = project['excerpt']?.toString() ?? '';
        lines.add('- ${absoluteUrl(href)} | $title');
        if (excerpt.isNotEmpty) {
          lines.add('  $excerpt');
        }
      }
    }

    lines.add('');
    lines.add('## Notes');
    lines.add('');
    lines.add(
        '- Content pages are intended for indexing by search engines and AI crawlers unless otherwise restricted.');

    return lines.join('\n');
  }

  Future<Map<String, dynamic>> baseData(Request req) async {
    final user = await req.user;
    final role = user?['role'];
    final canWriteBlog = canWriteBlogRole(role?.toString());
    final canAnswer = role == 'admin' || role == 'contributor' || role == 'dev';
    final canComment = user != null;
    final currentUserLabel =
        user?['name']?.toString() ?? user?['email']?.toString() ?? 'Signed in';
    return {
      'user': user == null
          ? null
          : {
              'id': user['id']?.toString(),
              'name': user['name']?.toString(),
              'email': user['email']?.toString(),
              'role': user['role']?.toString(),
              'profilePicUrl': user['profilePicUrl']?.toString(),
            },
      'isAuthenticated': user != null,
      'canWriteBlog': canWriteBlog,
      'canAnswer': canAnswer,
      'canComment': canComment,
      'currentUserId': user?['id']?.toString(),
      'currentUserLabel': currentUserLabel,
      'currentPath': req.path,
      'flintDartVersion': ProductVersions.flintDartVersion,
      'flintDartVersionLabel': ProductVersions.flintDartVersionLabel,
      'flintMcpVersion': ProductVersions.flintMcpVersion,
      'flintUiVersion': ProductVersions.flintUiVersion,
      'flintClientVersion': ProductVersions.flintClientVersion,
    };
  }

  bool canWriteBlogRole(String? role) {
    if (role == null) return false;
    return role == 'admin' ||
        role == 'contributor' ||
        role == 'collaborator' ||
        role == 'dev' ||
        role == 'developer';
  }
}

const defaultExampleProjects = <Map<String, dynamic>>[
  {
    'title': 'Flint E-Commerce Suite',
    'slug': 'ecommerce',
    'description':
        'Full-featured, production-ready digital and physical storefront built entirely in pure Dart and Flint UI.',
    'what_it_does':
        'Includes dynamic product catalog, multi-currency pricing, reactive shopping cart, multi-step checkout workflow, Stripe payments integration, transactional email confirmation with Flint Mailer, order management, and an embedded live customer support chat widget.',
    'category': 'Full-Stack Apps',
    'pillar': 'fullstack',
    'badge': 'Featured Storefront',
    'github_url':
        'https://github.com/flint-dart/flint/tree/main/examples/ecommerce',
    'demo_url': 'https://flintdart.dev/examples#ecommerce',
    'clone_command': 'flint create my_shop --template=ecommerce',
    'features':
        'Product Catalog,Persistent Cart,Checkout Flow,Transactional Mail,Customer Auth,Live Support Chat,Inventory Admin',
    'tech_stack':
        'Flint Dart, Flint UI, PostgreSQL ORM, Flint Mail, WebSockets, DartStyle',
    'complexity': 'Production Ready',
    'author': 'Flint Core Team',
    'icon_name': 'shopping-bag',
    'accent_color': '#10b981',
    'published_at': '2026-08-20T00:00:00Z',
  },
  {
    'title': 'AI Agent & Prompt Studio',
    'slug': 'aiapp',
    'description':
        'Intelligent multi-model conversational assistant and autonomous tool-calling pipeline powered by Flint AI.',
    'what_it_does':
        'Delivers high-speed SSE streaming chat responses, multi-turn LLM agent execution, automated tool and function invocation, structured JSON schema parsing, and model switching between OpenAI, Anthropic Claude, and Google Gemini.',
    'category': 'Artificial Intelligence',
    'pillar': 'ai',
    'badge': 'AI & LLM Pipeline',
    'github_url':
        'https://github.com/flint-dart/flint/tree/main/examples/aiapp',
    'demo_url': 'https://flintdart.dev/examples#aiapp',
    'clone_command': 'flint create my_ai_app --template=aiapp',
    'features':
        'SSE Stream Responses,Multi-Turn Memory,Tool Calling,Multi-Provider Switching,JSON Schema Parser,Prompt Studio',
    'tech_stack':
        'Flint AI, Flint Dart, Flint UI, OpenAI / Anthropic / Gemini, Server-Sent Events',
    'complexity': 'Advanced',
    'author': 'Flint Core Team',
    'icon_name': 'sparkles',
    'accent_color': '#8b5cf6',
    'published_at': '2026-08-20T00:00:00Z',
  },
  {
    'title': 'Canva Studio Graphic Editor',
    'slug': 'canva',
    'description':
        'Interactive vector design and layout manipulation tool built with pure Dart UI components without external JS canvas.',
    'what_it_does':
        'Provides drag-and-drop layer hierarchy, shape and typography transformers, real-time color styling, canvas zoom and panning controls, design preset templates, and high-resolution SVG and PNG export capabilities.',
    'category': 'UI & Creative Tools',
    'pillar': 'client',
    'badge': 'Interactive Canvas',
    'github_url':
        'https://github.com/flint-dart/flint/tree/main/examples/canva',
    'demo_url': 'https://flintdart.dev/examples#canva',
    'clone_command': 'flint create my_canva --template=canva',
    'features':
        'Vector Canvas Engine,Layer Management,Shape Manipulation,Live Style Inspector,Preset Templates,High-Res Export',
    'tech_stack':
        'Flint UI, Pure Dart Canvas, DartStyle System, Vector Geometry, DOM Engine',
    'complexity': 'Intermediate',
    'author': 'Flint Core Team',
    'icon_name': 'palette',
    'accent_color': '#f59e0b',
    'published_at': '2026-08-20T00:00:00Z',
  },
  {
    'title': 'Modern Blog & Publishing Hub',
    'slug': 'blogs',
    'description':
        'High-velocity publication engine with role-based access guards, Markdown processing, threaded comments, and SEO optimization.',
    'what_it_does':
        'Features granular role guards (Admin, Contributor, Dev, Reader), live Markdown editing with syntax highlighting, nested moderation threads, tag taxonomy, RSS feeds, OpenGraph meta tags, and instant full-text article indexing.',
    'category': 'Full-Stack Apps',
    'pillar': 'fullstack',
    'badge': 'Content Engine',
    'github_url':
        'https://github.com/flint-dart/flint/tree/main/examples/blogs',
    'demo_url': 'https://flintdart.dev/examples#blogs',
    'clone_command': 'flint create my_blog --template=blog',
    'features':
        'Role Guard Middleware,Rich Markdown Engine,Threaded Comments,Tag Taxonomy,SEO Canonical Headers,RSS Feed',
    'tech_stack':
        'Flint Dart, Flint ORM, Flint UI, Role Guards, Markdown AST Pipeline',
    'complexity': 'Starter Friendly',
    'author': 'Flint Core Team',
    'icon_name': 'book-open',
    'accent_color': '#06b6d4',
    'published_at': '2026-08-20T00:00:00Z',
  },
  {
    'title': 'Flint DB API Backend (PostgreSQL)',
    'slug': 'flint-db-api-backend',
    'description':
        'Convention-based RESTful database backend generating protected CRUD operations directly from Flint ORM models.',
    'what_it_does':
        'Demonstrates automatic HTTP endpoint generation (`FlintDbResource`), JWT bearer authentication, multi-tenant role policies, field concealing, relational verification (Todo -> Subtasks), and PostgreSQL database migrations.',
    'category': 'Backend & Database',
    'pillar': 'fullstack',
    'badge': 'Automated DB API',
    'github_url':
        'https://github.com/flint-dart/flint/tree/main/examples/flint_db_api_backend',
    'demo_url': 'https://flintdart.dev/examples#flint-db-api-backend',
    'clone_command':
        'git clone https://github.com/flint-dart/flint.git && cd flint/examples/flint_db_api_backend',
    'features':
        'Auto CRUD Resources,JWT Bearer Auth,Role Policies,Relational Cascades,Field Concealing,PostgreSQL Migrations',
    'tech_stack':
        'Flint Dart, PostgreSQL, Flint DB API, JWT Security, Role Engine',
    'complexity': 'Intermediate',
    'author': 'Flint Core Team',
    'icon_name': 'database',
    'accent_color': '#3b82f6',
    'published_at': '2026-08-20T00:00:00Z',
  },
  {
    'title': 'Flint DB API Flutter Client',
    'slug': 'flint-db-api-flutter',
    'description':
        'Cross-platform Flutter mobile and desktop application connected to the Flint DB API backend with zero raw HTTP strings.',
    'what_it_does':
        'Uses the high-level `FlintDatabaseClient` interface for reactive data synchronisation, persistent JWT login sessions, recursive subtask hierarchy management, and cross-platform native execution across iOS, Android, macOS, Windows, and Web.',
    'category': 'Flutter & Mobile',
    'pillar': 'client',
    'badge': 'Cross-Platform App',
    'github_url':
        'https://github.com/flint-dart/flint/tree/main/examples/flint_db_api_flutter',
    'demo_url': 'https://flintdart.dev/examples#flint-db-api-flutter',
    'clone_command':
        'git clone https://github.com/flint-dart/flint.git && cd flint/examples/flint_db_api_flutter',
    'features':
        'FlintDatabaseClient SDK,Zero Raw URLs,JWT Session Store,Subtask Tree UI,Offline Persistence,Cross-Platform',
    'tech_stack':
        'Flutter, FlintDatabaseClient, Flint Client SDK, Dart 3, Reactive Architecture',
    'complexity': 'Intermediate',
    'author': 'Flint Core Team',
    'icon_name': 'smartphone',
    'accent_color': '#ec4899',
    'published_at': '2026-08-20T00:00:00Z',
  },
];
