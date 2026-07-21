<?php

declare(strict_types=1);

final class PluginMeupluginBrandingAssets
{
    private const PUBLIC_DIRECTORY = 'public';

    public static function css(): array
    {
        return [
            self::withCacheBuster('css/psi.css'),
        ];
    }

    public static function javascript(): array
    {
        return [
            self::withCacheBuster('js/psi.js'),
        ];
    }

    public static function anonymousCss(): array
    {
        return self::css();
    }

    public static function anonymousJavascript(): array
    {
        return self::javascript();
    }

    private static function withCacheBuster(string $relativePath): string
    {
        $absolutePath = self::resolveAssetPath($relativePath);
        $timestamp = is_file($absolutePath) ? (string) filemtime($absolutePath) : '0';

        return sprintf('%s?build=%s', $relativePath, $timestamp);
    }

    private static function resolveAssetPath(string $relativePath): string
    {
        $normalizedRelativePath = str_replace('/', DIRECTORY_SEPARATOR, $relativePath);
        $pluginRoot = dirname(__DIR__);

        $publicAssetPath = $pluginRoot
            . DIRECTORY_SEPARATOR
            . self::PUBLIC_DIRECTORY
            . DIRECTORY_SEPARATOR
            . $normalizedRelativePath;

        if (is_file($publicAssetPath)) {
            return $publicAssetPath;
        }

        return $pluginRoot . DIRECTORY_SEPARATOR . $normalizedRelativePath;
    }
}
