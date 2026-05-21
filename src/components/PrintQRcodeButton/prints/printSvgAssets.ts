import patternAsset from './pattern.svg'

type SvgImport = string | { src: string }

function svgAssetSrc(asset: SvgImport): string {
    return typeof asset === 'string' ? asset : asset.src
}

export const PRINT_PATTERN_SRC = svgAssetSrc(patternAsset)
