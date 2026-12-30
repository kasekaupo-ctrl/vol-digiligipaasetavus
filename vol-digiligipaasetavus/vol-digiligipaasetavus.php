<?php
/**
 * Plugin Name: VOL Digiligip��setavus
 * Description: VOL.ee digiligip��setavuse aruande p�hjal tehtavad sihitud parandused.
 * Version: 1.0.1
 * Requires at least: 6.0
 * Requires PHP: 7.4
 * Author: Viljandimaa Omavalitsuste Liit
 * License: GPL-2.0-or-later
 */

defined( 'ABSPATH' ) || exit;

final class VOL_Digiligipaasetavus {
    const VERSION = '1.0.1';
    const OPTION = 'vol_digi_access_options';
    const PAGE = 'vol-digiligipaasetavus';

    public static function features() {
        return array(
            'cookie' => array( 'K�psiste teavituse kontrast', 'Tumeda tausta, heleda teksti ja selgelt eristuvate nuppude kasutamine Cookie Notice teavituses.' ),
            'iframe' => array( 'Kontaktilehe kaardi nimetus', 'Lisab tuvastatud X-GIS kaardile kirjeldava nimetuse, kui see puudub.' ),
            'links' => array( 'Nimetuseta lingid', 'Kirjeldab raportis tuvastatud haridusportaali ja �pilasesinduste artikli linke, kui neil puudub nimetus.' ),
            'accordion' => array( 'Getwid-akordionite parandused', 'Korrastab avamisnuppude semantika ja suletud paneelide fookuse. Kontrolli p�rast aktiveerimist avamist ja sulgemist.' ),
            'focus' => array( 'N�htav klaviatuurifookus', 'Lisab selge kahev�rvilise fookusekontuuri.' ),
            'skip' => array( 'Otse p�hisisu juurde', 'Lisab klaviatuuriga kasutatava p�hisisu lingi, kui teema olemasolevat linki ei tuvastata.' ),
        );
    }

    public static function options() {
        $stored = get_option( self::OPTION, array() );
        $stored = is_array( $stored ) ? $stored : array();
        $out = array();
        foreach ( self::features() as $key => $unused ) {
            $out[$key] = array_key_exists( $key, $stored ) ? (bool) $stored[$key] : true;
        }
        return $out;
    }

    public static function sanitize( $input ) {
        $input = is_array( $input ) ? $input : array();
        $out = array();
        foreach ( self::features() as $key => $unused ) {
            $out[$key] = isset( $input[$key] ) && '1' === (string) $input[$key];
        }
        return $out;
    }

    public static function init() {
        add_action( 'admin_menu', array( __CLASS__, 'menu' ) );
        add_action( 'admin_init', array( __CLASS__, 'register' ) );
        add_action( 'wp_enqueue_scripts', array( __CLASS__, 'enqueue' ), 100 );
        add_filter( 'body_class', array( __CLASS__, 'body_classes' ) );
        add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), array( __CLASS__, 'settings_link' ) );
    }

    public static function body_classes( $classes ) {
        $opts = self::options();
        foreach ( array( 'cookie', 'focus', 'skip' ) as $key ) {
            if ( $opts[$key] ) {
                $classes[] = 'vol-digi-' . $key;
            }
        }
        return $classes;
    }

    public static function enqueue() {
        $opts = self::options();
        if ( $opts['cookie'] || $opts['focus'] || $opts['skip'] ) {
            wp_enqueue_style( 'vol-digi-a11y', plugins_url( 'assets/accessibility.css', __FILE__ ), array(), self::VERSION );
        }
        if ( $opts['iframe'] || $opts['links'] || $opts['accordion'] || $opts['skip'] ) {
            wp_enqueue_script( 'vol-digi-a11y', plugins_url( 'assets/accessibility.js', __FILE__ ), array(), self::VERSION, true );
            wp_add_inline_script( 'vol-digi-a11y', 'window.volDigiConfig = ' . wp_json_encode( $opts ) . ';', 'before' );
        }
    }

    public static function menu() {
        add_options_page( 'VOL Digiligip��setavus', 'VOL Digiligip��setavus', 'manage_options', self::PAGE, array( __CLASS__, 'render' ) );
    }

    public static function register() {
        register_setting( 'vol_digi_group', self::OPTION, array( 'type' => 'array', 'sanitize_callback' => array( __CLASS__, 'sanitize' ), 'show_in_rest' => false ) );
    }

    public static function settings_link( $links ) {
        array_unshift( $links, '<a href="' . esc_url( admin_url( 'options-general.php?page=' . self::PAGE ) ) . '">Seaded</a>' );
        return $links;
    }

    public static function render() {
        if ( ! current_user_can( 'manage_options' ) ) { return; }
        $opts = self::options();
        ?>
        <div class="wrap">
            <h1>VOL Digiligip��setavus</h1>
            <p>Parandused p�hinevad vol.ee 15.12.2026 digiligip��setavuse kontrolli aruandel. Vali, millised parandused avalikul veebilehel rakenduvad.</p>
            <form method="post" action="options.php">
                <?php settings_fields( 'vol_digi_group' ); ?>
                <input type="hidden" name="<?php echo esc_attr( self::OPTION ); ?>[present]" value="1">
                <table class="form-table" role="presentation">
                    <?php foreach ( self::features() as $key => $feature ) : ?>
                        <tr>
                            <th scope="row"><label for="vol-digi-<?php echo esc_attr( $key ); ?>"><?php echo esc_html( $feature[0] ); ?></label></th>
                            <td><label><input id="vol-digi-<?php echo esc_attr( $key ); ?>" type="checkbox" name="<?php echo esc_attr( self::OPTION . '[' . $key . ']' ); ?>" value="1" <?php checked( $opts[$key] ); ?> aria-describedby="vol-digi-desc-<?php echo esc_attr( $key ); ?>"> Aktiivne</label>
                            <p id="vol-digi-desc-<?php echo esc_attr( $key ); ?>" class="description"><?php echo esc_html( $feature[1] ); ?></p></td>
                        </tr>
                    <?php endforeach; ?>
                </table>
                <?php submit_button( 'Salvesta muudatused' ); ?>
            </form>
            <h2>Kontroll p�rast muudatusi</h2>
            <ol>
                <li>T�hjenda lehe ja CDN-i vahem�lu, kui see on kasutusel.</li>
                <li>Kontrolli kontaktilehte, haridust, tervisedendust, kultuuritoetust ja eelarvet.</li>
                <li>Proovi Tab, Shift+Tab, Enter ja t�hikuklahvi. Kontrolli, et suletud paneelide sisu poleks fookuses.</li>
                <li>Korda Salvia testi ja vaata �le ka k�sitsi kontrollitavad n�uded.</li>
            </ol>
            <p><strong>M�rkus:</strong> plugin ei asenda t�ielikku WCAG auditit. Parandused ei muuda salvestatud lehesisu ega andmebaasis olevaid plokke.</p>
        </div>
        <?php
    }
}

VOL_Digiligipaasetavus::init();
