// 要求仕様書とプロンプトを生成するテンプレート関数

function generateSpecification(formData) {
    const today = new Date().toISOString().split('T')[0];

    let spec = `# 要求仕様書

**作成日:** ${today}

---

## 1. 基本情報

### 1.1 プロジェクト名
${formData.projectName || '（未記入）'}

### 1.2 概要/目的
${formData.overview || '（未記入）'}

### 1.3 対象ユーザー
${formData.targetUser || '（未記入）'}

---

## 2. 技術要件

### 2.1 アプリケーション種類
${formData.appType || '（未記入）'}

### 2.2 使用言語
${formData.language || '（未記入）'}

### 2.3 フレームワーク/ライブラリ
${formData.framework || '（未記入）'}

### 2.4 開発環境
${formData.devEnvironment || '（未記入）'}

### 2.5 本番環境
${formData.prodEnvironment || '（未記入）'}

### 2.6 制約事項
${formData.constraints || '（未記入）'}

---

## 3. 機能要件

### 3.1 主要機能
${formData.mainFeatures || '（未記入）'}

### 3.2 画面/UI要件
${formData.uiRequirements || '（未記入）'}

### 3.3 データ要件
${formData.dataRequirements || '（未記入）'}

---

## 4. その他

### 4.1 参考資料
${formData.references || '（未記入）'}

---

## 5. 議論が必要な項目

${generateDiscussionItems(formData)}

---

## 備考

`;

    return spec;
}

function generateDiscussionItems(formData) {
    const discussionItems = [];
    const discussionPreferences = formData.discussionPreferences || {};
    const fieldNames = {
        projectName: 'プロジェクト名',
        overview: '概要/目的',
        targetUser: '対象ユーザー',
        appType: 'アプリケーション種類',
        language: '使用言語',
        framework: 'フレームワーク/ライブラリ',
        devEnvironment: '開発環境',
        prodEnvironment: '本番環境',
        constraints: '制約事項',
        mainFeatures: '主要機能',
        uiRequirements: '画面/UI要件',
        dataRequirements: 'データ要件',
        references: '参考資料'
    };

    for (const [key, value] of Object.entries(formData)) {
        if (key === 'discussionPreferences') {
            continue;
        }
        if (value === '別途議論') {
            discussionItems.push(`- **${fieldNames[key]}**: 詳細について議論が必要`);
        } else if (value === 'お任せ') {
            discussionItems.push(`- **${fieldNames[key]}**: Codex に最適な提案を依頼`);
        }
    }

    for (const [key, value] of Object.entries(discussionPreferences)) {
        if (fieldNames[key]) {
            const discussionLabel = value.startsWith('議論希望:') ? '記載内容を基に議論希望' : value;
            discussionItems.push(`- **${fieldNames[key]}**: ${discussionLabel}`);
        }
    }

    if (discussionItems.length === 0) {
        return '特になし';
    }

    return discussionItems.join('\n');
}

function generatePrompt(formData) {
    const discussionPreferences = formData.discussionPreferences || {};
    const hasDiscussion = Object.values(formData).some(v => v === '別途議論' || v === 'お任せ')
        || Object.keys(discussionPreferences).length > 0;

    let prompt = `以下の要求仕様書に基づいて、プロジェクトの実装について議論したいと思います。

`;

    // 「お任せ」や「別途議論」がある場合の指示
    if (hasDiscussion) {
        prompt += `まず、以下の点について確認・提案をお願いします：

`;

        const fieldNames = {
            projectName: 'プロジェクト名',
            overview: '概要/目的',
            targetUser: '対象ユーザー',
            appType: 'アプリケーション種類',
            language: '使用言語',
            framework: 'フレームワーク/ライブラリ',
            devEnvironment: '開発環境',
            prodEnvironment: '本番環境',
            constraints: '制約事項',
            mainFeatures: '主要機能',
            uiRequirements: '画面/UI要件',
            dataRequirements: 'データ要件',
            references: '参考資料'
        };

        for (const [key, value] of Object.entries(formData)) {
            if (key === 'discussionPreferences') {
                continue;
            }
            if (value === '別途議論') {
                prompt += `- **${fieldNames[key]}**: 詳細について議論したい\n`;
            } else if (value === 'お任せ') {
                prompt += `- **${fieldNames[key]}**: 最適な提案をお願いします\n`;
            }
        }

        for (const [key, value] of Object.entries(discussionPreferences)) {
            if (fieldNames[key]) {
                const discussionLabel = value.startsWith('議論希望:') ? '記載内容を基に議論希望' : value;
                prompt += `- **${fieldNames[key]}**: ${discussionLabel}\n`;
            }
        }

        prompt += `\n以上を含む、要求仕様書に記載されている各内容について、妥当性確認と改善提案(代替案の提案含む)をお願いします。\n`;
        prompt += `また、未記入項目はすべてヒアリング前提で補完してください。\n`;
        prompt += `議論の後、議論結果を反映した実装可能レベルの二次要求仕様書を作成してください。\n\n`;
    } else {
        prompt += `記載済み項目は全項目について妥当性確認と改善提案(代替案の提案含む)をお願いします。\n`;
        prompt += `また、未記入項目はすべてヒアリング前提で補完してください。\n`;
        prompt += `議論の後、議論結果を反映した実装可能レベルの二次要求仕様書を作成してください。\n\n`;
    }

    prompt += `---

# 要求仕様書

## 1. 基本情報

**プロジェクト名:** ${formData.projectName || '（未記入）'}

**概要/目的:**
${formData.overview || '（未記入）'}

**対象ユーザー:** ${formData.targetUser || '（未記入）'}

## 2. 技術要件

**アプリケーション種類:**
選択肢：${formData.appTypeChoiceList || '（未記入）'}
選択した項目：${formData.appTypeSelectionLabel || '（未記入）'}${formData.appTypeOtherValue ? `\n自由記載内容：\n${formatFreeTextLines(formData.appTypeOtherValue)}` : ''}

**使用言語:** ${formData.language || '（未記入）'}

**フレームワーク/ライブラリ:** ${formData.framework || '（未記入）'}

**開発環境:**
${formData.devEnvironment || '（未記入）'}

**本番環境:**
選択肢：${formData.prodEnvironmentChoiceList || '（未記入）'}
選択した項目：${formData.prodEnvironmentSelectionLabel || '（未記入）'}${formData.prodEnvironmentOtherValue ? `\n自由記載内容：\n${formatFreeTextLines(formData.prodEnvironmentOtherValue)}` : ''}

**制約事項:**
${formData.constraints || '（未記入）'}

## 3. 機能要件

**主要機能:**
${formData.mainFeatures || '（未記入）'}

**画面/UI要件:**
${formData.uiRequirements || '（未記入）'}

**データ要件:**
${formData.dataRequirements || '（未記入）'}

## 4. その他

**参考資料:**
${formData.references || '（未記入）'}
`;

    return prompt;
}



function formatFreeTextLines(value) {
    const lines = value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    if (lines.length === 0) {
        return '- （未記入）';
    }
    return lines.map(line => `- ${line}`).join('\n');
}
