
# Repository Guidelines

このドキュメントは、このリポジトリの貢献ガイドです。
現状の構成と運用ルールを簡潔にまとめ、変更があれば随時更新します。

## プロジェクト構成とモジュール配置
- `DesktopApp/ReqDefineDocumentMakerForCodex/`: Codex向けWPFアプリ（.NET 8）
- `Specifications/`: 仕様書（`Specifications/WebApp_Specification.md`, `Specifications/DesktopApp_Specification.md`）
- `WebApp/`: Codex向けWebアプリ（HTML/CSS/JS）
- `ForClaude/`: Claude版の参照用資産（Web/デスクトップ/仕様書）
- `AGENTS.md`: 開発ガイド（このファイル）

`WebApp/template.js` と `DesktopApp/ReqDefineDocumentMakerForCodex/TemplateGenerator.cs` が出力フォーマットの中核です。

## 仕様書/プロンプトの出力仕様
- アプリケーション種類と本番環境の自由記載は、改行後に各行へ`- `を付与して出力する。
- プロンプトは妥当性確認と改善提案(代替案含む)を依頼する。
- 未記入項目はヒアリング前提で補完する指示を含める。
- 議論後は実装可能レベルの二次要求仕様書を作成する。
- 出力フォーマットは `WebApp/template.js` と `DesktopApp/ReqDefineDocumentMakerForCodex/TemplateGenerator.cs` を基準にする。
- 空欄は「（未記入）」で埋める。
- 議論オプションは「記載内容を基に議論希望」として出力する。
- プロンプトには議論依頼の箇条書きを含める。

## ビルド・テスト・開発コマンド
現状は依存関係なしの静的Webアプリです。
- `WebApp/index.html` をブラウザで開く: ローカル実行
- `WebApp/template.js` を編集: 仕様書/プロンプトの出力フォーマット調整
- `DesktopApp/ReqDefineDocumentMakerForCodex/` で `dotnet build` / `dotnet run`: WPF版のビルド/実行

ビルド/テスト環境を導入した場合は、この節に追記してください。

## コーディングスタイルと命名規約
- インデント: HTML/CSS/JSは4スペース。
- 命名: 変数/関数は`camelCase`、クラスは`PascalCase`、ファイル名は`kebab-case`。
- 文字コード: 既存ファイルの方針に合わせ、日本語のUI文言は許可。
- WPF側の色指定はリソースブラシを使用し、テーマ切替に追従させる。

フォーマッタ/リンタを導入したら、コマンドを明記してください。

## テスト方針
現状は自動テスト未導入です。
テストを追加する場合は次を基準にしてください。
- 仕様書/プロンプトの生成結果を検証するスナップショットテスト
- `WebApp/` に対応した軽量なテストランナーを採用

## コミットとプルリクエストのガイドライン
- コミットメッセージは現在形で簡潔に（例: `Add prompt option labels`）。
- プルリクエストには概要、関連Issue、検証方法を記載する。
- UI変更がある場合はスクリーンショットを添付する。

## エージェント向け注意事項
Codex CLI利用時は編集範囲を必要最小限に保ってください。
構成が変わったらこのガイドを更新してください。既存ファイルの文体やUI表現に合わせて修正してください。


