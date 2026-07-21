<?php

declare(strict_types=1);

define('PLUGIN_MEUPLUGIN_VERSION', '1.1.0');

require_once __DIR__ . '/inc/BrandingAssets.php';

function plugin_init_meuplugin(): void
{
    global $PLUGIN_HOOKS;

    $PLUGIN_HOOKS['csrf_compliant']['meuplugin'] = true;
    $PLUGIN_HOOKS['add_css']['meuplugin'] = PluginMeupluginBrandingAssets::css();
    $PLUGIN_HOOKS['add_javascript']['meuplugin'] = PluginMeupluginBrandingAssets::javascript();
    $PLUGIN_HOOKS['add_css_anonymous_page']['meuplugin'] = PluginMeupluginBrandingAssets::anonymousCss();
    $PLUGIN_HOOKS['add_javascript_anonymous_page']['meuplugin'] = PluginMeupluginBrandingAssets::anonymousJavascript();
}

function plugin_version_meuplugin(): array
{
    return [
        'name'         => 'PSI Modern UI',
        'version'      => PLUGIN_MEUPLUGIN_VERSION,
        'author'       => 'Equipe PSI Energy',
        'license'      => 'GPLv2+',
        'homepage'     => 'https://www.psienergy.com.br',
        'requirements' => [
            'glpi' => [
                'min' => '10.0.0',
            ],
        ],
    ];
}

function plugin_check_prerequisites_meuplugin(): bool
{
    if (version_compare(GLPI_VERSION, '10.0.0', '<')) {
        echo 'Este plugin requer o GLPI 10.0.0 ou superior.';
        return false;
    }

    return true;
}

function plugin_check_config_meuplugin(): bool
{
    return true;
}
