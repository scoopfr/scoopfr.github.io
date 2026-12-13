# Scoop - récupère les titres du jour depuis des flux RSS de médias francophones
# Usage : powershell -ExecutionPolicy Bypass -File scripts\fetch-news.ps1
# Sortie : scripts\news-today.txt (lu ensuite pour rédiger la leçon du jour)

$ErrorActionPreference = 'Continue'
$out = Join-Path $PSScriptRoot 'news-today.txt'
# Même liste que fetch_news.py (version de secours Windows, sans le regroupement automatique)
$feeds = [ordered]@{
  'Le Monde'                 = 'https://www.lemonde.fr/rss/une.xml'
  'Le Monde International'   = 'https://www.lemonde.fr/international/rss_full.xml'
  'Le Monde Economie'        = 'https://www.lemonde.fr/economie/rss_full.xml'
  'Le Monde Medias'          = 'https://www.lemonde.fr/actualite-medias/rss_full.xml'
  'Le Monde Culture'         = 'https://www.lemonde.fr/culture/rss_full.xml'
  'franceinfo'               = 'https://www.franceinfo.fr/titres.rss'
  'France 24'                = 'https://www.france24.com/fr/rss'
  'RFI'                      = 'https://www.rfi.fr/fr/rss'
  'Le Figaro'                = 'https://www.lefigaro.fr/rss/figaro_actualites.xml'
  'Le Figaro Flash (AFP)'    = 'https://www.lefigaro.fr/rss/figaro_flash-actu.xml'
  'Liberation'               = 'https://www.liberation.fr/arc/outboundfeeds/rss-all/?outputType=xml'
  'Ouest-France'             = 'https://www.ouest-france.fr/rss/une'
  '20 Minutes'               = 'https://www.20minutes.fr/feeds/rss-une.xml'
  'La Croix'                 = 'https://www.la-croix.com/RSS/UNIVERS'
  'Mediapart'                = 'https://www.mediapart.fr/articles/feed'
  'Courrier international'   = 'https://www.courrierinternational.com/feed/all/rss.xml'
  'Euronews'                 = 'https://fr.euronews.com/rss'
  'Radio-Canada'             = 'https://ici.radio-canada.ca/rss/4159'
  'Le Temps (Suisse)'        = 'https://www.letemps.ch/articles.rss'
  'L''Humanite'              = 'https://www.humanite.fr/feed'
  'Le Parisien'              = 'https://feeds.leparisien.fr/leparisien/rss'
  'BFMTV'                    = 'https://www.bfmtv.com/rss/news-24-7/'
  'HuffPost'                 = 'https://www.huffingtonpost.fr/feeds/index.xml'
  'La Tribune'               = 'https://www.latribune.fr/feed.xml'
  'Public Senat'             = 'https://www.publicsenat.fr/feed'
  'LCP'                      = 'https://lcp.fr/rss.xml'
  'TV5Monde'                 = 'https://information.tv5monde.com/rss.xml'
  'RTS (Suisse)'             = 'https://www.rts.ch/info/?format=rss/news'
  'RTBF (Belgique)'          = 'https://rss.rtbf.be/article/rss/highlight_rtbf_info.xml'
  'Le Devoir (Quebec)'       = 'https://www.ledevoir.com/rss/manchettes.xml'
  'NPR'                      = 'https://feeds.npr.org/1004/rss.xml'
  'El Pais English'          = 'https://feeds.elpais.com/mrss-s/pages/ep/site/english.elpais.com/portada'
  'BBC News'                 = 'https://feeds.bbci.co.uk/news/world/rss.xml'
  'The Guardian'             = 'https://www.theguardian.com/world/rss'
  'The New York Times'       = 'https://rss.nytimes.com/services/xml/rss/nyt/World.xml'
  'Al Jazeera'               = 'https://www.aljazeera.com/xml/rss/all.xml'
  'France 24 English'        = 'https://www.france24.com/en/rss'
}

function Get-Text($node) {
  if ($null -eq $node) { return '' }
  if ($node -is [string]) { $t = $node } else { $t = $node.InnerText }
  return (($t -replace '<[^>]+>', ' ') -replace '\s+', ' ').Trim()
}

$lines = @("Scoop - revue de presse brute du $(Get-Date -Format 'yyyy-MM-dd HH:mm')", '')
foreach ($name in $feeds.Keys) {
  try {
    $r = Invoke-WebRequest -Uri $feeds[$name] -UseBasicParsing -TimeoutSec 25
    [xml]$x = [System.Text.Encoding]::UTF8.GetString($r.RawContentStream.ToArray())
    $lines += "=== $name ==="
    foreach ($it in ($x.rss.channel.item | Select-Object -First 15)) {
      $d = Get-Text $it.description
      if ($d.Length -gt 300) { $d = $d.Substring(0, 300) + '...' }
      $lines += "- $(Get-Text $it.title)"
      $lines += "    $d"
      $lines += "    [$($it.pubDate)] $(Get-Text $it.link)"
    }
    $lines += ''
  } catch {
    $lines += "=== $name === ERREUR : $($_.Exception.Message)"
  }
}
$lines | Out-File -FilePath $out -Encoding utf8
Write-Output "OK -> $out"
